export class StudioError extends Error {
  constructor(public code: string, public status = 400) {
    super(code);
  }
}

const videoIdPattern = /^[A-Za-z0-9_-]{11}$/;
const channelIdPattern = /^UC[A-Za-z0-9_-]{22}$/;
const allowedHosts = new Set(["youtube.com", "www.youtube.com", "m.youtube.com"]);

function youtubeUrl(raw: string, reason: string): URL {
  try {
    const url = new URL(raw.trim());
    if (url.protocol === "https:" && !url.username && !url.password && !url.port) return url;
  } catch {
    // Use the same reason code for malformed and unsupported addresses.
  }
  throw new StudioError(reason);
}

export function parseVideo(raw: string): string {
  const url = youtubeUrl(raw, "VIDEO_URL_INVALID");
  const path = url.pathname.split("/").filter(Boolean);
  let id = "";
  if (url.hostname === "youtu.be" && path.length === 1) id = path[0];
  if (allowedHosts.has(url.hostname)) {
    if (url.pathname === "/watch") id = url.searchParams.get("v") ?? "";
    if (path.length === 2 && ["shorts", "live", "embed"].includes(path[0])) id = path[1];
  }
  if (!videoIdPattern.test(id)) throw new StudioError("VIDEO_URL_INVALID");
  return id;
}

export function parseChannel(raw: string): Record<string, string> {
  const text = raw.trim();
  if (/^@[\p{L}\p{M}\p{N}_.·-]{1,100}$/u.test(text)) return { forHandle: text };
  if (channelIdPattern.test(text)) return { id: text };
  const url = youtubeUrl(text, "CHANNEL_URL_INVALID");
  if (!allowedHosts.has(url.hostname)) throw new StudioError("CHANNEL_URL_INVALID");
  let path: string[];
  try {
    path = url.pathname.split("/").filter(Boolean).map(decodeURIComponent);
  } catch {
    throw new StudioError("CHANNEL_URL_INVALID");
  }
  if (channelIdPattern.test(path[1] ?? "") && path[0] === "channel" && path.length <= 3) return { id: path[1] };
  if (/^@[\p{L}\p{M}\p{N}_.·-]{1,100}$/u.test(path[0] ?? "") && path.length <= 2) return { forHandle: path[0] };
  if (path[0] === "user" && /^[A-Za-z0-9_-]{1,100}$/.test(path[1] ?? "") && path.length <= 3) {
    return { forUsername: path[1] };
  }
  throw new StudioError("CHANNEL_URL_INVALID");
}

async function lookup(resource: "channels" | "videos", params: Record<string, string>) {
  const key = Deno.env.get("YOUTUBE_METADATA_API_KEY");
  if (!key) throw new StudioError("METADATA_UNAVAILABLE", 503);
  const query = new URLSearchParams({ ...params, key });
  try {
    const result = await fetch("https://www.googleapis.com/youtube/v3/" + resource + "?" + query, {
      signal: AbortSignal.timeout(8000),
    });
    if (result.ok) {
      const data = await result.json();
      if (Array.isArray(data.items)) return data.items;
    }
  } catch {
    // Do not log request URLs containing the server API key.
  }
  throw new StudioError("METADATA_UNAVAILABLE", 503);
}

export async function readChannel(selector: Record<string, string>) {
  const items = await lookup("channels", { part: "snippet", ...selector });
  const item = items[0];
  if (items.length !== 1 || !channelIdPattern.test(item?.id ?? "") ||
      typeof item.snippet?.title !== "string" || typeof item.snippet?.description !== "string") {
    throw new StudioError("CHANNEL_NOT_FOUND", 404);
  }
  return { id: item.id as string, title: item.snippet.title as string, description: item.snippet.description as string };
}

export async function eligibleVideo(id: string, channelId: string) {
  const items = await lookup("videos", { part: "snippet,status,contentDetails,liveStreamingDetails", id });
  const item = items[0];
  if (items.length !== 1 || item?.id !== id) throw new StudioError("VIDEO_NOT_ACCESSIBLE", 404);
  const { snippet, status, contentDetails, liveStreamingDetails } = item;
  if (status?.privacyStatus !== "public") throw new StudioError("VIDEO_NOT_PUBLIC");
  if (snippet?.channelId !== channelId) throw new StudioError("VIDEO_CHANNEL_MISMATCH");
  const publishedAt = Date.parse(snippet?.publishedAt ?? "");
  if (!Number.isFinite(publishedAt)) throw new StudioError("VIDEO_STATE_UNKNOWN");
  if (publishedAt > Date.now() || status.publishAt && Date.parse(status.publishAt) > Date.now()) {
    throw new StudioError("VIDEO_SCHEDULED");
  }
  if (snippet.liveBroadcastContent === "upcoming" ||
      liveStreamingDetails?.scheduledStartTime && !liveStreamingDetails?.actualStartTime) {
    throw new StudioError("VIDEO_SCHEDULED");
  }
  if (snippet.liveBroadcastContent === "live" ||
      liveStreamingDetails?.actualStartTime && !liveStreamingDetails?.actualEndTime) {
    throw new StudioError("VIDEO_LIVE");
  }
  if (status.uploadStatus && status.uploadStatus !== "processed") throw new StudioError("VIDEO_NOT_ACCESSIBLE");
  if (snippet.liveBroadcastContent !== "none" || typeof status.embeddable !== "boolean" ||
      typeof snippet.title !== "string" || typeof snippet.description !== "string" ||
      !/^P(?=.+)(?:\d+D)?(?:T(?=\d)(?:\d+H)?(?:\d+M)?(?:\d+S)?)?$/.test(contentDetails?.duration ?? "") ||
      !/[1-9]/.test(contentDetails.duration)) throw new StudioError("VIDEO_STATE_UNKNOWN");
  if (contentDetails.contentRating?.ytRating === "ytAgeRestricted" ||
      contentDetails.regionRestriction?.allowed !== undefined ||
      contentDetails.regionRestriction?.blocked?.length) throw new StudioError("VIDEO_RESTRICTED");
  return {
    id, channelId, title: snippet.title, description: snippet.description,
    language: snippet.defaultAudioLanguage ?? snippet.defaultLanguage ?? null,
    publishedAt: snippet.publishedAt, duration: contentDetails.duration, embeddable: status.embeddable,
  };
}
