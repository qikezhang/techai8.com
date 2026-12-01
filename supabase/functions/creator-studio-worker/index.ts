import { createClient } from "npm:@supabase/supabase-js@2.89.0";
import { eligibleVideo, StudioError } from "../creator-studio/youtube.ts";

const roles = {
  media: "CREATOR_MEDIA_WORKER_TOKEN",
  analysis: "CREATOR_ANALYSIS_WORKER_TOKEN",
  qa: "CREATOR_QA_WORKER_TOKEN",
};
type Role = keyof typeof roles;
const uuid = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i;
const hash = /^[a-f0-9]{64}$/;
const codePattern = /^[A-Z][A-Z0-9_]{1,59}$/;
const bucket = "worldview-source";

async function digest(value: string) {
  return new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value)));
}
async function authorized(request: Request, role: Role) {
  const supplied = request.headers.get("authorization")?.match(/^Bearer ([A-Za-z0-9_-]{43,128})$/)?.[1];
  const expected = Deno.env.get(roles[role]);
  if (!supplied || !expected || !/^[A-Za-z0-9_-]{43,128}$/.test(expected)) return false;
  const [left, right] = await Promise.all([digest(supplied), digest(expected)]);
  let mismatch = 0;
  for (let i = 0; i < left.length; i++) mismatch |= left[i] ^ right[i];
  return mismatch === 0;
}
function value(input: unknown, pattern: RegExp) {
  if (typeof input !== "string" || !pattern.test(input)) throw new StudioError("INPUT_INVALID");
  return input;
}
function integer(input: unknown, min: number) {
  if (typeof input !== "number" || !Number.isSafeInteger(input) || input < min) throw new StudioError("INPUT_INVALID");
  return input;
}
function record(input: unknown) {
  if (!input || typeof input !== "object" || Array.isArray(input)) throw new StudioError("INPUT_INVALID");
  return input as Record<string, unknown>;
}
async function read(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) throw new StudioError("INPUT_INVALID");
  const decoder = new TextDecoder();
  let bytes = 0;
  let raw = "";
  for (;;) {
    const next = await reader.read();
    if (next.done) break;
    bytes += next.value.byteLength;
    if (bytes > 512 * 1024) {
      await reader.cancel();
      throw new StudioError("INPUT_TOO_LARGE", 413);
    }
    raw += decoder.decode(next.value, { stream: true });
  }
  try {
    return record(JSON.parse(raw + decoder.decode()));
  } catch {
    throw new StudioError("INPUT_INVALID");
  }
}

Deno.serve(async (request) => {
  const respond = (body: unknown, status = 200) => Response.json(body, {
    status, headers: { "Cache-Control": "private, no-store" },
  });
  if (request.method !== "POST") return respond({ code: "METHOD_NOT_ALLOWED" }, 405);
  const role = request.headers.get("x-worldview-worker-role") as Role;
  if (!Object.hasOwn(roles, role) || !await authorized(request, role)) return respond({ code: "WORKER_UNAUTHORIZED" }, 401);

  try {
    const body = await read(request);
    const url = Deno.env.get("SUPABASE_URL");
    const secret = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!url || !secret) throw new StudioError("SERVICE_UNAVAILABLE", 503);
    const admin = createClient(url, secret, { auth: { persistSession: false, autoRefreshToken: false } });
    const rpc = async (name: string, args: Record<string, unknown>) => {
      const { data, error } = await admin.rpc("wv_" + name, args);
      if (!error) return data;
      if (error.code === "P0001" && codePattern.test(error.message)) throw new StudioError(error.message, 409);
      console.error("Creator worker database operation failed", error.code);
      throw new StudioError("SERVICE_UNAVAILABLE", 503);
    };
    const job = () => ({ p_run: value(body.jobId, uuid) });
    const lease = () => ({ ...job(), p_token: value(body.leaseToken, uuid) });
    const artifact = () => ({ p_digest: value(body.sha256, hash), p_bytes: integer(body.bytes, 1) });
    const queue = role === "media" ? 1 : 2;
    const workerId = "techai8-queue-" + queue;

    if (role !== "qa" && body.action === "heartbeat") {
      const state = value(body.state, /^(WORKER_READY|WAITING_FOR_QUOTA|WAITING_FOR_CAPACITY|ANALYZING|ANALYSIS_FAILED|EFFECT_UNKNOWN)$/);
      const refresh = body.quotaRefreshAt;
      if (refresh != null && (typeof refresh !== "string" || !Number.isFinite(Date.parse(refresh)))) {
        throw new StudioError("INPUT_INVALID");
      }
      const { error } = await admin.from("worker_heartbeats").upsert({
        worker_id: workerId, queue, state, refreshed_at: new Date().toISOString(),
        quota_refresh_at: refresh ?? null,
        weekly_quota_state: body.weeklyQuotaState == null ? null : value(body.weeklyQuotaState, /^[A-Z_]{3,40}$/),
        version: body.version == null ? null : value(body.version, /^[A-Za-z0-9._-]{1,40}$/),
      }, { onConflict: "worker_id" });
      if (error) throw new StudioError("SERVICE_UNAVAILABLE", 503);
      return respond({ ok: true });
    }
    if (role !== "qa" && body.action === "claim") {
      return respond(await rpc("claim", {
        p_queue: queue, p_worker: workerId, p_free_bytes: queue === 1 ? integer(body.freeBytes, 0) : null,
      }));
    }
    if (role !== "qa" && body.action === "renew") {
      return respond(await rpc("renew", lease()));
    }

    if (role === "media" && body.action === "prune-expired-uploads") {
      const paths = await rpc("expired_uploads", {});
      if (!paths.length) return respond({ deleted: 0 });
      const { error } = await admin.storage.from(bucket).remove(paths);
      if (error) throw new StudioError("STORAGE_UNAVAILABLE", 503);
      return respond({ deleted: paths.length });
    }
    if (role === "media" && (body.action === "source-url" || body.action === "delete-source")) {
      const run = await rpc("lease", lease());
      if (run.state !== "MEDIA_PREPARING") throw new StudioError("STATE_INVALID", 409);
      const { data, error } = await admin.from("video_submissions")
        .select("id,user_id,channel_id,videos(source_video_id)").eq("id", run.submission_id).single();
      if (error || !data) throw new StudioError("SUBMISSION_NOT_FOUND", 404);
      const path = data.user_id + "/" + data.id + "/original";
      const store = admin.storage.from(bucket);
      if (body.action === "source-url") {
        const video = Array.isArray(data.videos) ? data.videos[0] : data.videos;
        if (!video) throw new StudioError("SUBMISSION_NOT_FOUND", 404);
        await eligibleVideo(video.source_video_id, data.channel_id);
        const { data: source, error: lookupError } = await store.info(path);
        if (lookupError || !source) throw new StudioError("STORAGE_UNAVAILABLE", 503);
        const bytes = source.size ?? source.metadata?.size;
        if (!Number.isSafeInteger(bytes) || bytes < 1) throw new StudioError("SOURCE_SIZE_INVALID", 503);
        const { data: signed, error: signedError } = await store.createSignedUrl(path, 300);
        if (signedError || !signed?.signedUrl) throw new StudioError("STORAGE_UNAVAILABLE", 503);
        return respond({ signedUrl: signed.signedUrl, bytes });
      }
      const { error: deleteError } = await store.remove([path]);
      if (deleteError) throw new StudioError("STORAGE_UNAVAILABLE", 503);
      const { data: remaining, error: listError } = await store.list(data.user_id + "/" + data.id, { search: "original" });
      if (listError || remaining.some((file: { name: string }) => file.name === "original")) throw new StudioError("SOURCE_CLEANUP_PENDING", 503);
      return respond({ deleted: true });
    }
    if (role === "media" && body.action === "media-result") {
      const state = value(body.state, /^(BUNDLE_READY|MEDIA_FAILED|MEDIA_QUEUED|QUALITY_REJECTED)$/);
      await rpc("media_result", {
        ...lease(), ...(state === "BUNDLE_READY" ? artifact() : { p_digest: null, p_bytes: null }),
        p_state: state, p_reason: value(body.reason ?? state, codePattern),
        p_metadata: state === "BUNDLE_READY" ? record(body.metadata) : {},
      });
      return respond({ ok: true });
    }
    if (role === "analysis" && body.action === "start-analysis") {
      await rpc("start_model", {
        ...lease(), p_model: value(body.model, /^[A-Za-z0-9 _./+-]{1,100}$/),
        p_version: value(body.modelVersion, /^[A-Za-z0-9 _./+-]{1,100}$/),
        p_bundle_sha: value(body.bundleSha256, hash), p_max_cost: integer(body.maxCostMicros, 1),
      });
      return respond({ ok: true });
    }
    if (role === "analysis" && body.action === "confirm-analysis-start") {
      await rpc("confirm_model_started", lease());
      return respond({ ok: true });
    }
    if (role === "analysis" && body.action === "analysis-result") {
      const state = value(body.state, /^(QA_PENDING|ANALYSIS_FAILED|EFFECT_UNKNOWN|WAITING_FOR_QUOTA|WAITING_FOR_CAPACITY)$/);
      await rpc("analysis_result", {
        ...lease(), ...(state === "QA_PENDING" ? artifact() : { p_digest: null, p_bytes: null }),
        p_state: state, p_usage: body.usage == null ? null : record(body.usage),
      });
      return respond({ ok: true });
    }
    if (role === "qa" && body.action === "qa-result") {
      if (typeof body.passed !== "boolean") throw new StudioError("INPUT_INVALID");
      await rpc("qa_result", {
        ...job(), ...artifact(), p_passed: body.passed,
        p_document: body.passed ? record(body.document) : null,
      });
      return respond({ ok: true });
    }
    if (role === "qa" && body.action === "cleanup-due") return respond(await rpc("cleanup_due", {}));
    if (role === "qa" && body.action === "cleanup-result") {
      await rpc("cleanup_result", { ...job(), ...artifact(), p_receipt: record(body.receipt) });
      return respond({ ok: true });
    }
    throw new StudioError("ACTION_INVALID");
  } catch (error) {
    if (error instanceof StudioError) return respond({ code: error.code }, error.status);
    console.error("Creator worker unexpected failure", error instanceof Error ? error.name : "unknown");
    return respond({ code: "SERVICE_UNAVAILABLE" }, 503);
  }
});
