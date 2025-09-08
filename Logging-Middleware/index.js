// Logging-Middleware/index.js
const LOG_API = "http://20.244.56.144/evaluation-service/logs";

/**
 * Helper: clamp string to maxLen and ensure it's a string
 */
function clampString(v, maxLen = 48) {
  if (v === null || v === undefined) return "";
  v = String(v);
  if (v.length <= maxLen) return v;
  return v.slice(0, maxLen);
}

/**
 * log(stack, level, package, message)
 * - stack, level, package must be lowercase strings per spec
 * - message trimmed to <= 48 chars to satisfy test server
 */
async function log(stack, level, pkg, message) {
  // be tolerant if env var missing (avoid throwing)
  const token = process.env.EVAL_TOKEN;
  if (!token) {
    // debug: print locally but don't crash
    console.warn("EVAL_TOKEN not set — skipping sending logs to evaluation server");
    return;
  }

  try {
    // Normalize / clamp fields
    const payload = {
      stack: clampString((stack || "").toLowerCase(), 48),
      level: clampString((level || "").toLowerCase(), 48),
      package: clampString((pkg || "").toLowerCase(), 48),
      message: clampString(typeof message === "string" ? message : JSON.stringify(message), 48)
    };

    const res = await globalThis.fetch(LOG_API, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      const body = await res.text().catch(()=>"<no body>");
      console.error("Failed to log:", res.status, body);
    }
  } catch (err) {
    console.error("Logging error:", err && err.message ? err.message : err);
  }
}

module.exports = log;
