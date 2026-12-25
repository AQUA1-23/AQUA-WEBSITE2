const { onRequest } = require("firebase-functions/v2/https");
const logger = require("firebase-functions/logger");
const admin = require("firebase-admin");

admin.initializeApp();

// SAFETY: This endpoint intentionally does not create or modify license records yet.
// Before enabling key generation, map the existing AQUA database schema and add
// server-side rate limits, replay protection, and the approved legacy key format.
exports.api = onRequest(
  { region: "asia-southeast1", cors: true, maxInstances: 5 },
  async (req, res) => {
    res.set("Cache-Control", "no-store");
    if (req.method !== "POST" || req.path !== "/verify") {
      return res.status(404).json({ message: "Endpoint not found." });
    }
    const ip = (req.headers["x-forwarded-for"] || req.ip || "")
      .toString().split(",")[0].trim();
    if (!ip) return res.status(400).json({ message: "Could not verify network address." });

    logger.info("AQUA verification request received", { ipPresent: true });
    return res.status(503).json({
      status: "setup_required",
      message: "Secure verification is being configured. Please try again later."
    });
  }
);
