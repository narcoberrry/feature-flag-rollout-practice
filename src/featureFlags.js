const FLAGS = {
  new_dashboard_ui: { env: "FLAG_NEW_DASHBOARD", envs: ["development", "staging"], roles: ["beta"], users: ["user_101"] },
  ai_smart_search: { env: "FLAG_AI_SEARCH", envs: ["development"], roles: ["beta", "admin"], users: ["user_102"] },
  beta_csv_export: { env: "FLAG_BETA_EXPORT", envs: ["development", "staging"], tiers: ["pro"], users: ["user_103"] },
  dark_mode_v2: { env: "FLAG_DARK_MODE", envs: ["development", "staging", "production"], roles: [], users: [] }
};
function isFeatureEnabled(flagName, user = {}) {
  const r = FLAGS[flagName];
  if (!r) return false;
  if (process.env[r.env] !== undefined) return process.env[r.env] === "true";
  const env = process.env.APP_ENV || "production";
  if (r.envs.includes(env)) return true;
  if (user.id && r.users.includes(user.id)) return true;
  if (user.role && r.roles && r.roles.includes(user.role)) return true;
  if (user.tier && r.tiers && r.tiers.includes(user.tier)) return true;
  return false;
}
module.exports = { FLAGS, isFeatureEnabled };
