// Backend-Test-Submission/routes/shortener.js
const express = require("express");
const router = express.Router();
const log = require("../../Logging-Middleware");

// In-memory store for shortcodes
const urls = {};

// POST /shorturls -> create a short link
router.post("/", (req, res) => {
  const { url, validity, shortcode } = req.body;

  if (!url) {
    log("backend", "error", "route", "No URL provided");
    return res.status(400).json({ error: "URL required" });
  }

  const code = shortcode || Math.random().toString(36).substring(2, 7);
  const expiry = validity ? Date.now() + validity * 60000 : null;

  urls[code] = { url, expiry };
  log("backend", "info", "route", `Created shortcode ${code} -> ${url}`);

  res.json({ shortLink: `http://localhost:5000/${code}`, expiry });
});

// DEV-only: view all stored shortcodes (must be BEFORE the param route)
router.get("/__debug_urls", (req, res) => {
  return res.json(urls);
});

// GET /:code -> redirect to the original URL
router.get("/:code", (req, res) => {
  const code = req.params.code;
  const entry = urls[code];

  console.log(`GET /${code} requested (entry exists=${!!entry})`);

  if (!entry) {
    log("backend", "warn", "route", `Shortcode ${code} not found`);
    return res.status(404).json({ error: "Not found" });
  }

  if (entry.expiry && entry.expiry < Date.now()) {
    log("backend", "warn", "route", `Shortcode ${code} expired`);
    return res.status(410).json({ error: "Expired" });
  }

  let target = entry.url;
  if (!target || typeof target !== "string") {
    log("backend", "error", "route", `Shortcode ${code} has invalid url: ${target}`);
    return res.status(500).json({ error: "Invalid entry" });
  }

  // Ensure absolute URL (prepend https:// if missing)
  if (!/^https?:\/\//i.test(target)) {
    target = "https://" + target;
  }

  console.log(`Redirecting code=${code} -> ${target}`);
  log("backend", "info", "route", `Redirect ${code} -> ${target}`);

  return res.redirect(302, target);
});

module.exports = router;
