# Feature Flag, A/B Test & Canary Rollout

- **Feature Flags (`src/featureFlags.js`):** 4개 플래그 환경 변수(`APP_ENV`, `FLAG_*`) 및 사용자 속성(`id`, `role`, `tier`) 토글 제어
- **A/B Testing (`src/abTest.js`, `logs/experiment.log`):** SHA-256 해시 기반 Variant A/B 할당 일관성 및 `exposure`/`conversion` 이벤트 추적 로그
- **Canary Rollout (`config/rollout-config.json`, `src/canaryRollout.js`, `logs/canary-rollout.log`):** `1