const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const LOG_PATH = path.join(__dirname, "../logs/experiment.log");

function assignVariant(userId, experimentName = "checkout_v2") {
  const hash = crypto.createHash("sha256").update(`${experimentName}:${userId}`).digest("hex");
  const bucket = parseInt(hash.slice(0, 8), 16) % 100;
  return bucket < 50 ? "Variant_A_Control" : "Variant_B_Treatment";
}
function trackEvent(userId, experimentName, eventType, meta = {}) {
  const variant = assignVariant(userId, experimentName);
  const entry = { timestamp: new Date().toISOString(), experiment: experimentName, userId, variant, eventType, ...meta };
  fs.appendFileSync(LOG_PATH, JSON.stringify(entry) + "\n");
  return entry;
}
module.exports = { assignVariant, trackEvent };
