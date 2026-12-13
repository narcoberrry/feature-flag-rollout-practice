const fs = require("fs");
const path = require("path");
const config = require("../config/rollout-config.json");
const LOG_PATH = path.join(__dirname, "../logs/canary-rollout.log");

function logRollout(data) {
  fs.appendFileSync(LOG_PATH, JSON.stringify({ timestamp: new Date().toISOString(), ...data }) + "\n");
}
function runCanarySimulation(failAt = 50) {
  for (const pct of config.stages) {
    const err = pct >= failAt ? 0.14 : 0.01;
    const ms = pct >= failAt ? 620 : 110;
    const ok = err <= config.healthThreshold.maxErrorRate && ms <= config.healthThreshold.maxLatencyMs;
    if (!ok) {
      logRollout({ stage: `${pct}%`, status: "ROLLBACK_TRIGGERED", err, ms, resetTraffic: "0%", version: config.stableVersion });
      return { rolledBack: true, failedStage: pct };
    }
    logRollout({ stage: `${pct}%`, status: "HEALTHY_PROMOTED", err, ms, version: config.canaryVersion });
  }
  return { rolledBack: false, activeTraffic: 100 };
}
module.exports = { runCanarySimulation };
