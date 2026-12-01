import { createClient } from "@supabase/supabase-js";
import { Upload } from "tus-js-client";

const root = document.querySelector("#studio");
const view = document.querySelector("#studio-view");
const status = document.querySelector("#studio-status");
const config = root.dataset;
const routes = {
  dashboard: "Overview", channel: "Channel verification", submit: "Submit a video",
  videos: "My videos", account: "Account settings",
};
const progress = {
  WAITING_FOR_SOURCE_MEDIA: "Waiting for source media", MEDIA_QUEUED: "Media preparation queued",
  MEDIA_PREPARING: "Media preparing", BUNDLE_READY: "AI analysis queued",
  WAITING_FOR_CAPACITY: "Waiting for AI capacity", WAITING_FOR_QUOTA: "Waiting for AI quota",
  MODEL_AUTHORIZED: "AI handoff pending", ANALYZING: "Analyzing", QA_PENDING: "Quality review", QA_PASSED: "Quality review passed",
  CLEANUP_PENDING: "Finishing media cleanup", COMPLETE: "Report ready", QUALITY_REJECTED: "Media quality rejected",
  MEDIA_FAILED: "Media preparation failed", ANALYSIS_FAILED: "Analysis failed",
  QA_REJECTED: "Quality review needs attention", EFFECT_UNKNOWN: "Analysis needs attention",
  NEEDS_ATTENTION: "Needs attention",
};
const messages = {
  ADMISSION_PAUSED: "Channel verification and submissions are currently paused.",
  SERVICE_UNAVAILABLE: "Creator Studio is temporarily unavailable. Try again shortly.",
  SIGN_IN_REQUIRED: "Your session expired. Sign in to continue.",
  EMAIL_UNVERIFIED: "Verify your email address before continuing.",
  CHANNEL_URL_INVALID: "Enter a YouTube channel URL or @handle.",
  CHANNEL_NOT_FOUND: "We could not resolve that YouTube channel.",
  OTHER_CHANNEL_BOUND: "Your account is already linked to a different channel.",
  CHALLENGE_EXPIRED: "This challenge has expired. Request a new code.",
  CHALLENGE_LIMIT: "This account or channel has reached the hourly challenge limit.",
  VERIFICATION_COOLDOWN: "Too many verification checks. Try again in 15 minutes.",
  CHALLENGE_NOT_FOUND: "We did not find the code. Check that it appears on its own line in the public description.",
  CHANNEL_NOT_VERIFIED: "Verify control of your YouTube channel before submitting a video.",
  VIDEO_URL_INVALID: "Enter a YouTube video URL.",
  VIDEO_NOT_ACCESSIBLE: "We could not access this video on YouTube.",
  VIDEO_NOT_PUBLIC: "Your YouTube video must be Public.",
  VIDEO_CHANNEL_MISMATCH: "This video belongs to a different YouTube channel.",
  VIDEO_SCHEDULED: "Submit this video after it has been published.",
  VIDEO_LIVE: "Submit a public replay after the live stream has ended.",
  VIDEO_STATE_UNKNOWN: "We could not confirm that this video is eligible.",
  VIDEO_RESTRICTED: "This video has an age or regional restriction.",
  DISCLOSURE_CHANGED: "The AI processing notice changed. Reload this page and review the updated notice.",
  CONSENT_REQUIRED: "Confirm your rights, age and consent to analysis.",
  DUPLICATE_VIDEO: "A free analysis for this video has already been requested.",
  GLOBAL_LIMIT: "All free analysis slots for today have been taken.",
  CHANNEL_LIMIT: "Your channel has used today's free analysis slots.",
  QUEUE_FULL: "The processing queue is full. Try again later.",
  SOURCE_REQUIRED: "Upload an authorized original first.",
  SOURCE_UPLOAD_FAILED: "The upload could not be confirmed. Select the same file to resume or check whether it finished.",
  SOURCE_FILE_INVALID: "Choose an MP4, MOV or WebM file up to 10 GB.",
  METADATA_UNAVAILABLE: "YouTube eligibility checks are temporarily unavailable.",
  REPORT_NOT_FOUND: "This report is unavailable.",
  RATE_LIMITED: "Too many requests. Try again later.",
  CAPTCHA_REQUIRED: "Complete the security check to continue.",
  CAPTCHA_UNAVAILABLE: "The security check could not load. Refresh the page to try again.",
};

let auth;
let session;
let dashboard;
let activeChallenge;
let recovery = false;
let renderVersion = 0;
let actionInProgress = false;
let turnstileLoading;
let removeCaptcha = () => {};
let submissionKey;

function element(tag, text, attrs = {}) {
  const node = document.createElement(tag);
  if (text != null) node.textContent = text;
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  return node;
}
function button(label, type = "button") {
  return element("button", label, { type, class: "button primary" });
}
function link(label, href) {
  return element("a", label, { href, class: "text-link" });
}
function panel(title, narrow = false) {
  const section = element("section", null, { class: narrow ? "studio-panel narrow" : "studio-panel" });
  section.append(element("h2", title));
  view.append(section);
  return section;
}
function form() {
  return element("form", null, { class: "studio-form" });
}
function field(target, label, name, type, attrs = {}) {
  const input = element(type === "textarea" ? "textarea" : "input", null, { name, ...attrs });
  if (type !== "textarea") input.type = type;
  const wrapper = element("label", type === "checkbox" ? null : label, type === "checkbox" ? { class: "studio-check" } : {});
  wrapper.append(input);
  if (type === "checkbox") wrapper.append(element("span", label));
  target.append(wrapper);
  return input;
}
function showStatus(text = "") {
  status.textContent = text;
}
function formatDate(value, utc = false) {
  const date = new Date(value);
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium", timeStyle: "short", ...(utc ? { timeZone: "UTC" } : {}),
  }).format(date) + (utc ? " UTC" : "");
}
function errorMessage(error) {
  return messages[error.message] ?? "The request could not be completed. Check your details and try again.";
}
async function perform(control, operation) {
  if (actionInProgress) return;
  actionInProgress = true;
  if (control) control.disabled = true;
  showStatus();
  let feedback = "";
  try {
    await operation();
  } catch (error) {
    feedback = errorMessage(error);
    if (["GLOBAL_LIMIT", "CHANNEL_LIMIT"].includes(error.message) && dashboard?.quota.reopensAt) {
      feedback += " Next slots open " + formatDate(dashboard.quota.reopensAt, true) + ".";
    }
    if (error.message === "SIGN_IN_REQUIRED") {
      session = null;
      dashboard = null;
      await render();
    }
  } finally {
    actionInProgress = false;
    if (control) control.disabled = false;
    if (feedback) showStatus(feedback);
  }
}
function bind(target, label, operation) {
  const control = button(label, "submit");
  target.append(control);
  target.addEventListener("submit", (event) => {
    event.preventDefault();
    void perform(control, () => operation(new FormData(target)));
  });
}
function act(target, label, operation) {
  const control = button(label);
  control.addEventListener("click", () => void perform(control, operation));
  target.append(control);
  return control;
}
function turnstile() {
  if (!turnstileLoading) {
    turnstileLoading = new Promise((resolve, reject) => {
      const script = element("script", null, {
        src: "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit", async: "",
      });
      script.onload = () => window.turnstile.ready(() => resolve(window.turnstile));
      script.onerror = () => reject(new Error("CAPTCHA_UNAVAILABLE"));
      document.head.append(script);
    });
  }
  return turnstileLoading;
}
async function withCaptcha(target) {
  const container = element("div");
  target.append(container);
  const api = await turnstile();
  if (!container.isConnected) return () => { throw new Error("CAPTCHA_REQUIRED"); };
  let token = "";
  const id = api.render(container, {
    sitekey: config.captcha, callback: (value) => { token = value; },
    "expired-callback": () => { token = ""; },
    "error-callback": () => { token = ""; },
  });
  removeCaptcha = () => api.remove(id);
  return async (operation) => {
    if (!token) throw new Error("CAPTCHA_REQUIRED");
    try {
      return await operation(token);
    } finally {
      if (container.isConnected) api.reset(id);
      token = "";
    }
  };
}
async function call(action, fields = {}) {
  const { data } = await auth.auth.getSession();
  const token = data.session?.access_token;
  if (!token) throw new Error("SIGN_IN_REQUIRED");
  const response = await fetch(config.url + "/functions/v1/creator-studio", {
    method: "POST",
    headers: { "Content-Type": "application/json", apikey: config.key, Authorization: "Bearer " + token },
    body: JSON.stringify({ action, ...fields }),
    cache: "no-store",
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.code || "SERVICE_UNAVAILABLE");
  return body;
}
const path = () => location.origin + location.pathname;
const route = () => location.hash.slice(1).split("/");
async function authPage(page, version) {
  if (page === "email-verification") {
    const section = panel("Check your email", true);
    section.append(element("p", "Open the verification link in this browser to complete your registration."), link("Sign in", "#sign-in"));
    return;
  }
  const reset = page === "forgot-password";
  const signup = page === "sign-up";
  const section = panel(signup ? "Create an account" : reset ? "Reset your password" : "Sign in", true);
  const target = form();
  field(target, "Email address", "email", "email", { required: "", maxlength: "254", autocomplete: "email" });
  if (!reset) {
    field(target, "Password", "password", "password", { required: "", minlength: signup ? "12" : "1", autocomplete: signup ? "new-password" : "current-password" });
  }
  section.append(target);
  let captchaRequest = () => { throw new Error("CAPTCHA_UNAVAILABLE"); };
  const captcha = withCaptcha(target);
  bind(target, signup ? "Create account" : reset ? "Send reset link" : "Sign in", async (values) => {
    const email = values.get("email").trim();
    const password = values.get("password");
    const result = await captchaRequest((captchaToken) => {
      if (reset) return auth.auth.resetPasswordForEmail(email, { redirectTo: path() + "?flow=recovery", captchaToken });
      if (signup) return auth.auth.signUp({ email, password, options: { emailRedirectTo: path(), captchaToken } });
      return auth.auth.signInWithPassword({ email, password, options: { captchaToken } });
    });
    if (result.error) {
      if (result.error.code === "email_not_confirmed") throw new Error("EMAIL_UNVERIFIED");
      throw result.error;
    }
    if (reset) showStatus("If an account exists for that address, you will receive a reset link.");
    else if (signup) location.hash = "email-verification";
    else {
      session = result.data.session;
      dashboard = null;
      location.hash = "dashboard";
      await render();
    }
  });
  const links = element("p", null, { class: "studio-actions" });
  links.append(signup || reset ? link("Sign in", "#sign-in") : link("Create an account", "#sign-up"));
  if (!signup && !reset) links.append(link("Forgot your password?", "#forgot-password"));
  section.append(links);
  if (!reset && config.google === "true") {
    act(section, "Continue with Google", async () => {
      const { error } = await auth.auth.signInWithOAuth({ provider: "google", options: { redirectTo: path() } });
      if (error) throw error;
    });
  }
  try {
    captchaRequest = await captcha;
  } catch {
    if (version === renderVersion) showStatus(messages.CAPTCHA_UNAVAILABLE);
  }
}
function resetPassword() {
  const section = panel("Choose a new password", true);
  const target = form();
  field(target, "New password", "password", "password", { required: "", minlength: "12", autocomplete: "new-password" });
  bind(target, "Save new password", async (values) => {
    const { error } = await auth.auth.updateUser({ password: values.get("password") });
    if (error) throw error;
    recovery = false;
    history.replaceState({}, "", path() + "#dashboard");
    await render();
    showStatus("Your password has been updated.");
  });
  section.append(target);
}
function navigation(page) {
  const nav = element("nav", null, { class: "studio-nav", "aria-label": "Creator Studio" });
  for (const [id, label] of Object.entries(routes)) {
    const anchor = link(label, "#" + id);
    if (id === page) anchor.setAttribute("aria-current", "page");
    nav.append(anchor);
  }
  act(nav, "Sign out", async () => {
    const { error } = await auth.auth.signOut({ scope: "local" });
    if (error) throw error;
    session = null;
    dashboard = null;
    activeChallenge = null;
    submissionKey = null;
    recovery = false;
    location.hash = "sign-in";
    await render();
  });
  view.append(nav);
}
function isVerified(channel) {
  return channel && !channel.revoked_at && new Date(channel.expires_at).getTime() > Date.now();
}
function quotaInfo(target) {
  const { globalRemaining, channelRemaining, reopensAt } = dashboard.quota;
  const list = element("dl", null, { class: "studio-quota" });
  for (const [label, text] of [["Site slots remaining", globalRemaining], ["Channel slots remaining", channelRemaining ?? "Verify your channel"], ["Resets", formatDate(reopensAt, true)]]) {
    const entry = element("div");
    entry.append(element("dt", label), element("dd", text));
    list.append(entry);
  }
  target.append(list);
}
function overview() {
  const section = panel("Overview");
  const channel = dashboard.channel;
  section.append(element("p", isVerified(channel) ? channel.channel_title + " · Channel control verified" : "Verify your YouTube channel to submit a video."));
  quotaInfo(section);
  const actions = element("div", null, { class: "studio-actions" });
  actions.append(link(isVerified(channel) ? "Submit a video" : "Verify your channel", isVerified(channel) ? "#submit" : "#channel"), link("My videos", "#videos"));
  section.append(actions);
}
function channelPage() {
  const section = panel("Channel verification");
  const channel = dashboard.channel;
  if (isVerified(channel)) {
    section.append(element("p", channel.channel_title + " · Channel control verified"),
      element("p", "Verification expires " + formatDate(channel.expires_at) + "."));
    if (!activeChallenge) return;
  }
  if (!dashboard.admission) {
    section.append(element("p", messages.ADMISSION_PAUSED));
    return;
  }
  if (activeChallenge) {
    section.append(element("p", "Add this code on its own line in the channel’s public description. Save the description on YouTube before checking it here."));
    section.append(element("code", activeChallenge.code, { class: "studio-code" }),
      element("p", "Expires " + formatDate(activeChallenge.expiresAt) + "."));
    const actions = element("div", null, { class: "studio-actions" });
    act(actions, "Copy code", async () => {
      await navigator.clipboard.writeText(activeChallenge.code);
      showStatus("Verification code copied.");
    });
    act(actions, "Verify", async () => {
      await call("verify", { challengeId: activeChallenge.id });
      activeChallenge = null;
      dashboard = null;
      await render();
      showStatus("Channel control verified. You can remove the code from your YouTube description.");
    });
    act(actions, "Use another code", async () => {
      activeChallenge = null;
      await render();
    });
    section.append(actions);
    return;
  }
  const target = form();
  field(target, "YouTube channel URL or @handle", "channel", "text", { required: "", maxlength: "300" });
  bind(target, "Get verification code", async (values) => {
    activeChallenge = await call("challenge", { channel: values.get("channel") });
    await render();
  });
  section.append(target);
}
function submitPage() {
  const section = panel("Submit a video");
  if (!dashboard.admission || !isVerified(dashboard.channel)) {
    section.append(element("p", !dashboard.admission ? messages.ADMISSION_PAUSED : messages.CHANNEL_NOT_VERIFIED));
    if (dashboard.admission) section.append(link("Verify your channel", "#channel"));
    return;
  }
  quotaInfo(section);
  if (!dashboard.quota.globalRemaining || !dashboard.quota.channelRemaining) {
    section.append(element("p", !dashboard.quota.globalRemaining ? messages.GLOBAL_LIMIT : messages.CHANNEL_LIMIT));
    return;
  }
  const target = form();
  field(target, "Public YouTube video URL", "url", "url", { required: "", maxlength: "400" });
  field(target, "Creative context (optional)", "context", "textarea", { maxlength: "4000", rows: "3" });
  field(target, "I have the rights needed to let TECHAI8 process the video and all included materials.", "rights", "checkbox", { required: "" });
  if (dashboard.disclosure?.text) target.append(element("p", dashboard.disclosure.text));
  field(target, "I consent to AI-only processing by TECHAI8 and its disclosed AI provider.", "aiConsent", "checkbox", { required: "" });
  field(target, "I authorize public display after review (optional).", "publicDisplay", "checkbox");
  field(target, "I am at least 18 years old.", "adult", "checkbox", { required: "" });
  bind(target, "Check video eligibility", async (values) => {
    const data = Object.fromEntries(values);
    const snapshot = JSON.stringify(data);
    if (submissionKey?.snapshot !== snapshot) submissionKey = { id: crypto.randomUUID(), snapshot };
    const result = await call("submit", {
      ...data, rights: data.rights === "on", aiConsent: data.aiConsent === "on",
      adult: data.adult === "on", disclosureVersion: dashboard.disclosure?.version, publicDisplay: data.publicDisplay === "on", idempotencyKey: submissionKey.id,
    });
    submissionKey = null;
    dashboard = null;
    location.hash = "videos/" + result.id;
    await render();
  });
  section.append(target);
}
function relation(row, name) {
  return Array.isArray(row[name]) ? row[name][0] : row[name];
}
async function uploadSource(file, id) {
  if (!file || !file.size || file.size > 10 * 1024 ** 3 ||
      !["video/mp4", "video/quicktime", "video/webm"].includes(file.type)) throw new Error("SOURCE_FILE_INVALID");
  const { data } = await auth.auth.getSession();
  if (!data.session) throw new Error("SIGN_IN_REQUIRED");
  const project = new URL(config.url).hostname.split(".")[0];
  return new Promise((resolve, reject) => {
    const upload = new Upload(file, {
      endpoint: "https://" + project + ".storage.supabase.co/storage/v1/upload/resumable",
      headers: { authorization: "Bearer " + data.session.access_token, apikey: config.key },
      metadata: {
        bucketName: "worldview-source", objectName: data.session.user.id + "/" + id + "/original",
        contentType: file.type, cacheControl: "0",
      },
      fingerprint: () => Promise.resolve(["worldview-source", project, data.session.user.id, id, file.name, file.size, file.lastModified].join(":")),
      chunkSize: 6 * 1024 * 1024,
      retryDelays: [0, 2000, 5000, 10000],
      removeFingerprintOnSuccess: true,
      onError: () => reject(new Error("SOURCE_UPLOAD_FAILED")),
      onProgress: (sent, total) => showStatus("Uploading original media · " + Math.floor(100 * sent / total) + "%"),
      onSuccess: resolve,
    });
    upload.findPreviousUploads().then(([previous]) => {
      if (previous) upload.resumeFromPreviousUpload(previous);
      upload.start();
    }).catch(() => reject(new Error("SOURCE_UPLOAD_FAILED")));
  });
}
function videoList() {
  const section = panel("My videos");
  if (!dashboard.submissions.length) {
    section.append(element("p", "Your submitted videos will appear here."), link("Submit a video", "#submit"));
    return;
  }
  const list = element("ul", null, { class: "studio-list" });
  for (const record of dashboard.submissions) {
    const item = element("li");
    const video = relation(record, "videos");
    const run = relation(record, "analysis_runs");
    item.append(element("h3", video.original_title), element("p", progress[run?.state ?? record.status] ?? "Submitted"),
      link("Open submission", "#videos/" + record.id));
    list.append(item);
  }
  section.append(list);
}
function videoPage(id) {
  const record = dashboard.submissions.find((item) => item.id === id);
  const section = panel("Analysis progress");
  section.append(link("All videos", "#videos"));
  if (!record) {
    section.append(element("p", "This submission is unavailable."));
    return;
  }
  const video = relation(record, "videos");
  const run = relation(record, "analysis_runs");
  section.append(element("h3", video.original_title), element("p", progress[run?.state ?? record.status] ?? "Submitted"));
  if (run) {
    section.append(element("p", "Job " + run.id), element("p", "Last updated " + formatDate(run.updated_at)));
    if (run.state === "COMPLETE") section.append(link("Open Video Passport", "#report/" + run.id));
  }
  if (!run && record.status === "WAITING_FOR_SOURCE_MEDIA" && dashboard.admission && isVerified(dashboard.channel)) {
    section.append(element("p", "Provide the original MP4, MOV or WebM file you are authorized to share. Your task joins the queue after eligibility and quota checks."));
    quotaInfo(section);
    if (dashboard.quota.globalRemaining && dashboard.quota.channelRemaining) {
      const target = form();
      field(target, "Original video", "source", "file", { required: "", accept: "video/mp4,video/quicktime,video/webm" });
      const admit = async () => {
        await call("admit", { submissionId: id });
        dashboard = null;
        await render();
      };
      bind(target, "Upload and request analysis", async (values) => {
        await uploadSource(values.get("source"), id);
        await admit();
      });
      section.append(target);
      act(section, "Check existing upload", admit);
    }
  }
  act(section, "Refresh status", async () => {
    dashboard = null;
    await render();
  });
  section.append(element("h3", "Upgrade to Video Story VIP"), element("p", "VIP orders and audience research are currently unavailable."));
}
const dimensionNames = {
  visual_identity: "Visual Identity", audio_identity: "Audio Identity", temporal_experience: "Temporal Experience",
  artistic_originality: "Artistic Originality", emotional_experience: "Emotional Experience",
  scene_suitability: "Scene Suitability", production_quality: "Production Quality", discovery_potential: "Discovery Potential",
};
function timecode(seconds) {
  return [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, Math.floor(seconds) % 60]
    .map((value) => String(value).padStart(2, "0")).join(":");
}
async function reportPage(id, version) {
  const result = await call("report", { jobId: id });
  if (version !== renderVersion) return;
  const passport = result.document;
  const section = panel("Video Passport");
  section.classList.add("studio-report");
  section.append(link("My videos", "#videos"), element("h3", passport.title ?? passport.original_title),
    element("p", "AI-only analysis · Quality review passed " + formatDate(result.qa_passed_at)),
    element("p", passport.disclosures?.relationship ?? "Findings describe the available AI evidence and coverage."));
  if (/^https:\/\/www\.youtube\.com\/watch\?v=[A-Za-z0-9_-]{11}$/.test(passport.source_video_url)) {
    section.append(link("Watch on YouTube", passport.source_video_url));
  }
  const evidence = new Map((passport.evidence ?? []).map((record) => [record.id, record]));
  for (const [name, title] of Object.entries(dimensionNames)) {
    const item = passport.dimensions?.[name];
    const details = element("details");
    details.append(element("summary", title + " · " + (({ assessed: "Assessed", unverified: "Unverified", not_assessed: "Not assessed" })[item?.status] ?? "Not assessed")));
    if (item?.summary) details.append(element("p", item.summary));
    if (item?.confidence != null) details.append(element("p", "Confidence " + item.confidence));
    const list = element("ul");
    for (const ref of item?.evidence_refs ?? []) {
      const record = evidence.get(ref);
      if (!record) continue;
      const stamp = record.timecode ? timecode(record.timecode.start_seconds) + "–" + timecode(record.timecode.end_seconds) + " · " : "";
      list.append(element("li", stamp + record.id + " · " + (record.observation ?? record.label ?? "")));
    }
    for (const limit of item?.limitations ?? []) list.append(element("li", limit));
    if (list.children.length) details.append(list);
    section.append(details);
  }
  if (passport.coverage) {
    const coverage = element("details");
    coverage.append(element("summary", "Analysis coverage"));
    for (const [name, scope] of Object.entries(passport.coverage)) {
      if (name === "duration_seconds") continue;
      const description = Array.isArray(scope)
        ? scope.map((item) => typeof item === "string" ? item :
          item.modality + " " + timecode(item.timecode.start_seconds) + "–" + timecode(item.timecode.end_seconds)).join(", ")
        : scope;
      if (description) coverage.append(element("p", name.replaceAll("_", " ") + " · " + description));
    }
    section.append(coverage);
  }
  act(section, "Download Passport JSON", async () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(passport, null, 2) + "\n"], { type: "application/json" }));
    const anchor = element("a", null, { href: url, download: "video-passport.json" });
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
}
function accountPage() {
  const section = panel("Account settings", true);
  section.append(element("p", session.user.email + " · Email verified"));
  const target = form();
  const input = field(target, "Display name", "name", "text", { maxlength: "100", autocomplete: "name" });
  input.value = dashboard.profile.display_name;
  bind(target, "Save profile", async (values) => {
    dashboard.profile = await call("profile", { displayName: values.get("name") });
    showStatus("Profile saved.");
  });
  section.append(target, link("Reset password", "#forgot-password"));
}
async function render() {
  const version = ++renderVersion;
  removeCaptcha();
  removeCaptcha = () => {};
  view.replaceChildren();
  showStatus();
  const [page, id] = route();
  if (recovery && session) return resetPassword();
  if (!session || page === "forgot-password") return authPage(page, version);
  const selected = Object.hasOwn(routes, page) || page === "report" ? page : "dashboard";
  navigation(selected);
  try {
    if (!dashboard) {
      showStatus("Loading your workspace…");
      const loaded = await call("dashboard");
      if (version !== renderVersion) return;
      dashboard = loaded;
      showStatus();
    }
    if (selected === "dashboard") overview();
    if (selected === "channel") channelPage();
    if (selected === "submit") submitPage();
    if (selected === "videos") id ? videoPage(id) : videoList();
    if (selected === "report") await reportPage(id, version);
    if (selected === "account") accountPage();
  } catch (error) {
    if (version !== renderVersion) return;
    if (error.message === "SIGN_IN_REQUIRED" || error.message === "EMAIL_UNVERIFIED") {
      session = null;
      dashboard = null;
      await render();
    }
    showStatus(errorMessage(error));
  }
}
async function start() {
  const params = new URL(location.href).searchParams;
  recovery = params.get("flow") === "recovery";
  auth = createClient(config.url, config.key, { auth: { flowType: "pkce" } });
  auth.auth.onAuthStateChange((event, current) => {
    if (event === "PASSWORD_RECOVERY") recovery = true;
    if (event === "SIGNED_OUT") {
      session = null;
      dashboard = null;
      activeChallenge = null;
      if (!actionInProgress) setTimeout(() => void render(), 0);
    } else if (current && session?.user.id !== current.user.id && event !== "INITIAL_SESSION") {
      session = current;
      dashboard = null;
      if (!actionInProgress) setTimeout(() => void render(), 0);
    }
  });
  const { data, error } = await auth.auth.getSession();
  session = data.session;
  if (params.has("code") || params.has("flow") || params.has("error")) {
    history.replaceState({}, "", path() + location.hash);
  }
  if (!session) recovery = false;
  window.addEventListener("hashchange", () => void render());
  await render();
  if (error || params.has("error")) showStatus("This sign-in link is unavailable or expired. Request a new link.");
}
if (config.url) start().catch(() => showStatus(messages.SERVICE_UNAVAILABLE));
