import { createClient } from "npm:@supabase/supabase-js@2.89.0";
import { eligibleVideo, parseChannel, parseVideo, readChannel, StudioError } from "./youtube.ts";

const uuid = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i;
const origins = new Set((Deno.env.get("CREATOR_STUDIO_ALLOWED_ORIGINS") ?? "").split(",").map((s) => s.trim()).filter(Boolean));
const conflictCodes = new Set([
  "OTHER_CHANNEL_BOUND", "CHALLENGE_EXPIRED", "DUPLICATE_VIDEO", "IDEMPOTENCY_CONFLICT",
  "SUBMISSION_NOT_ELIGIBLE", "ORDER_EXISTS", "COUPON_INELIGIBLE", "DISCLOSURE_CHANGED",
]);
const limitCodes = new Set(["RATE_LIMITED", "CHALLENGE_LIMIT", "VERIFICATION_COOLDOWN", "GLOBAL_LIMIT", "CHANNEL_LIMIT"]);
const unavailableCodes = new Set(["ADMISSION_PAUSED", "QUEUE_FULL", "VIP_UNAVAILABLE"]);

async function sha256(value: string) {
  const raw = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value)));
  return encodeHex(raw);
}
function encodeHex(bytes: Uint8Array) {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}
function required(value: unknown, max: number) {
  if (typeof value !== "string" || !value.trim() || value.length > max) throw new StudioError("INPUT_INVALID");
  return value.trim();
}
function key(value: unknown) {
  if (typeof value !== "string" || !uuid.test(value)) throw new StudioError("INPUT_INVALID");
  return value;
}
function backendError(error: { message: string; code?: string }): never {
  const { message } = error;
  if (error.code === "P0001") {
    if (conflictCodes.has(message)) throw new StudioError(message, 409);
    if (limitCodes.has(message)) throw new StudioError(message, 429);
    if (unavailableCodes.has(message)) throw new StudioError(message, 503);
    if (["EMAIL_UNVERIFIED", "CHANNEL_NOT_VERIFIED"].includes(message)) throw new StudioError(message, 403);
    if (["SUBMISSION_NOT_FOUND", "REPORT_NOT_FOUND"].includes(message)) throw new StudioError(message, 404);
    if (["VIDEO_SCHEDULED", "VIDEO_CHANNEL_MISMATCH", "SOURCE_REQUIRED"].includes(message)) throw new StudioError(message);
  }
  console.error("Creator Studio database operation failed", error.code ?? "unknown");
  throw new StudioError("SERVICE_UNAVAILABLE", 503);
}

Deno.serve(async (req) => {
  const origin = req.headers.get("origin") ?? "";
  const headers = new Headers({
    "Cache-Control": "private, no-store",
    "Content-Type": "application/json",
    "Vary": "Origin",
  });
  const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers });
  if (origin && !origins.has(origin)) return json({ code: "ORIGIN_NOT_ALLOWED" }, 403);
  if (origin) {
    headers.set("Access-Control-Allow-Origin", origin);
    headers.set("Access-Control-Allow-Headers", "authorization, x-client-info, apikey, content-type");
    headers.set("Access-Control-Allow-Methods", "POST, OPTIONS");
  }
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers });
  if (req.method !== "POST") return json({ code: "METHOD_NOT_ALLOWED" }, 405);

  try {
    const token = req.headers.get("authorization")?.match(/^Bearer (\S+)$/i)?.[1];
    if (!token) throw new StudioError("SIGN_IN_REQUIRED", 401);
    const url = Deno.env.get("SUPABASE_URL");
    const secret = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    const publicKey = Deno.env.get("SUPABASE_ANON_KEY");
    if (!url || !secret || !publicKey) throw new StudioError("SERVICE_UNAVAILABLE", 503);
    const authOptions = { persistSession: false, autoRefreshToken: false };
    const client = createClient(url, publicKey, {
      auth: authOptions, global: { headers: { Authorization: "Bearer " + token } },
    });
    const { data: identity, error: authError } = await client.auth.getUser(token);
    if (authError || !identity.user) throw new StudioError("SIGN_IN_REQUIRED", 401);
    const user = identity.user;
    if (!user.email_confirmed_at) throw new StudioError("EMAIL_UNVERIFIED", 403);

    const reader = req.body?.getReader();
    if (!reader) throw new StudioError("INPUT_INVALID");
    const decoder = new TextDecoder();
    let data = "";
    let bytes = 0;
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > 16384) {
        await reader.cancel();
        throw new StudioError("INPUT_TOO_LARGE", 413);
      }
      data += decoder.decode(value, { stream: true });
    }
    let body: Record<string, unknown>;
    try {
      body = JSON.parse(data + decoder.decode());
      if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error();
    } catch {
      throw new StudioError("INPUT_INVALID");
    }

    const admin = createClient(url, secret, { auth: authOptions });
    const p_user = user.id;
    const rpc = async (name: string, args: Record<string, unknown> = {}) => {
      const result = await admin.rpc("wv_" + name, { p_user, ...args });
      if (result.error) backendError(result.error);
      return result.data;
    };
    const rate = (operation: string, max: number, window: string) =>
      rpc("rate", { p_operation: operation, p_max: max, p_window: window });
    const getChannel = async () => {
      const { data, error } = await client.from("verified_channels").select(
        "channel_id,channel_title,method,verified_at,expires_at,revoked_at",
      ).maybeSingle();
      if (error) backendError(error);
      return data;
    };
    const requireChannel = async () => {
      const channel = await getChannel();
      if (!channel || channel.revoked_at || Date.parse(channel.expires_at) <= Date.now()) {
        throw new StudioError("CHANNEL_NOT_VERIFIED", 403);
      }
      return channel.channel_id as string;
    };
    const lookupSubmission = async (id: string) => {
      const { data, error } = await client.from("video_submissions")
        .select("id,status,channel_id,videos(source_video_id,original_title),analysis_runs(id,state,created_at,updated_at)")
        .eq("id", id).maybeSingle();
      if (error) backendError(error);
      if (!data) throw new StudioError("SUBMISSION_NOT_FOUND", 404);
      return data;
    };

    const disclosure = async () => {
      const { data, error } = await admin.from("system_limits")
        .select("ai_disclosure_version,ai_disclosure_text").single();
      if (error) backendError(error);
      return { version: data.ai_disclosure_version, text: data.ai_disclosure_text };
    };

    switch (body.action) {
      case "dashboard": {
        const [profile, channel, quota, submissions, orders, admission] = await Promise.all([
          rpc("profile"), getChannel(), rpc("quota"),
          client.from("video_submissions").select(
            "id,status,created_at,updated_at,videos(source_video_id,original_title),analysis_runs(id,state,created_at,updated_at)",
          ).order("created_at", { ascending: false }).limit(50),
          client.from("orders").select("id,submission_id,payment_state,fulfillment_state,due_cents,currency,created_at")
            .order("created_at", { ascending: false }).limit(50),
          rpc("gate").then(() => true, (error) => {
            if (error instanceof StudioError && error.code === "ADMISSION_PAUSED") return false;
            throw error;
          }),
        ]);
        if (submissions.error) backendError(submissions.error);
        if (orders.error) backendError(orders.error);
        return json({ profile, channel, quota, submissions: submissions.data, orders: orders.data, admission, disclosure: admission ? await disclosure() : null });
      }
      case "profile": {
        const value = body.displayName;
        if (typeof value !== "string" || value.length > 100) throw new StudioError("INPUT_INVALID");
        await rate("PROFILE_CHANGE", 10, "1 hour");
        return json(await rpc("profile", { p_display_name: value.trim() }));
      }
      case "challenge": {
        const selector = parseChannel(required(body.channel, 300));
        await rpc("gate");
        await rpc("profile");
        await rate("CHANNEL_LOOKUP", 3, "1 hour");
        const channel = await readChannel(selector);
        const code = "TECHAI8-" + encodeHex(crypto.getRandomValues(new Uint8Array(16)));
        const challenge = await rpc("challenge", { p_channel: channel.id, p_title: channel.title, p_hash: await sha256(code) });
        return json({ ...challenge, code }, 201);
      }
      case "verify": {
        const id = key(body.challengeId);
        const attempt = await rpc("verify_attempt", { p_challenge: id });
        const channel = await readChannel({ id: attempt.channelId });
        const candidates = [...channel.description.matchAll(/^\s*(TECHAI8-[a-f0-9]{32})\s*$/gm)].map((match) => match[1]);
        const matched = (await Promise.all(candidates.map(sha256))).includes(attempt.hash);
        const verified = await rpc("finish_verification", { p_challenge: id, p_matched: matched });
        if (!verified) throw new StudioError("CHALLENGE_NOT_FOUND", 409);
        return json({ verified: true, channel: await getChannel() });
      }
      case "submit": {
        const videoId = parseVideo(required(body.url, 400));
        const requestKey = key(body.idempotencyKey);
        if (body.rights !== true || body.aiConsent !== true || body.adult !== true) {
          throw new StudioError("CONSENT_REQUIRED");
        }
        const context = body.context ?? "";
        if (typeof context !== "string" || context.length > 4000) throw new StudioError("INPUT_INVALID");
        await rpc("gate");
        const provider = await disclosure();
        if (body.disclosureVersion !== provider.version) throw new StudioError("DISCLOSURE_CHANGED", 409);
        const channel = await requireChannel();
        await rate("SUBMISSION_METADATA", 12, "1 hour");
        const video = await eligibleVideo(videoId, channel);
        return json(await rpc("submit", {
          p_key: requestKey, p_video: video, p_context: context, p_public: body.publicDisplay === true,
          p_disclosure_version: provider.version,
        }), 201);
      }
      case "admit": {
        const id = key(body.submissionId);
        const submission = await lookupSubmission(id);
        const run = Array.isArray(submission.analysis_runs) ? submission.analysis_runs[0] : submission.analysis_runs;
        if (run) return json({ jobId: run.id, state: run.state });
        await rpc("gate");
        const channel = await requireChannel();
        await rate("ADMISSION_METADATA", 12, "1 hour");
        const video = Array.isArray(submission.videos) ? submission.videos[0] : submission.videos;
        if (!video) throw new StudioError("SUBMISSION_NOT_FOUND", 404);
        await eligibleVideo(video.source_video_id, channel);
        return json(await rpc("admit", { p_submission: id, p_checked_video: video.source_video_id }), 201);
      }
      case "report": {
        const id = key(body.jobId);
        const { data, error } = await client.from("video_passports").select("document,qa_passed_at")
          .eq("run_id", id).maybeSingle();
        if (error) backendError(error);
        if (!data) throw new StudioError("REPORT_NOT_FOUND", 404);
        return json(data);
      }
      case "vip-order": {
        const submissionId = key(body.submissionId);
        const requestKey = key(body.idempotencyKey);
        const coupon = body.coupon == null ? null : required(body.coupon, 100);
        await rate("VIP_ORDER_REQUEST", 12, "1 hour");
        return json(await rpc("vip_order", {
          p_submission: submissionId, p_key: requestKey, p_coupon_hash: coupon ? await sha256(coupon) : null,
        }), 201);
      }
      default: throw new StudioError("ACTION_INVALID");
    }
  } catch (error) {
    if (error instanceof StudioError) return json({ code: error.code }, error.status);
    console.error("Creator Studio unexpected failure", error instanceof Error ? error.name : "unknown");
    return json({ code: "SERVICE_UNAVAILABLE" }, 503);
  }
});
