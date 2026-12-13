const fs = require("fs");
const { isFeatureEnabled } = require("./featureFlags");
const { assignVariant, trackEvent } = require("./abTest");
const { runCanarySimulation } = require("./canaryRollout");

fs.writeFileSync("logs/experiment.log", "");
fs.writeFileSync("logs/canary-rollout.log", "");

const users = [
  { id: "user_101", role: "regular", tier: "free" },
  { id: "user_202", role: "beta", tier: "free" },
  { id: "user_303", role: "regular", tier: "pro" },
  { id: "user_404", role: "regular", tier: "free" }
];
console.log("=== 1. Feature Flags ===");
users.forEach(u => console.log(u.id, { ui: isFeatureEnabled("new_dashboard_ui", u), search: isFeatureEnabled("ai_smart_search", u), csv: isFeatureEnabled("beta_csv_export", u), dark: isFeatureEnabled("dark_mode_v2", u) }));

console.log("=== 2. A/B Stickiness & Events ===");
users.forEach(u => {
  const v1 = assignVariant(u.id), v2 = assignVariant(u.id);
  console.log(u.id, "sticky:", v1 === v2, v1);
  trackEvent(u.id, "checkout_v2", "exposure");
  if (u.id !== "user_404") trackEvent(u.id, "checkout_v2", "conversion", { amount: 29000 });
});

console.log("=== 3. Canary 1->10->50->100% & Rollback ===");
console.log("Success:", runCanarySimulation(999));
console.log("Rollback:", runCanarySimulation(50));
