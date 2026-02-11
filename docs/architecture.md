# Runner Architecture (Security + Scale)

## Request flow

1. Browser sends `POST /api/execute` with language, code, and tests.
2. API applies token-bucket rate limiting by client fingerprint (IP + user-agent).
3. API validates payload size and per-field size before execution.
4. API checks deterministic in-memory execution cache.
5. On cache miss, API acquires a bounded execution slot (`RUNNER_MAX_CONCURRENT`).
6. Docker sandbox executes tests with network disabled and resource limits.
7. API enriches results, stores cache entry, and returns results + operational metadata.

## Security controls

- Token-bucket rate limiting (`RUNNER_RATE_LIMIT_*`).
- Strict JSON/code/input size limits (`RUNNER_MAX_*`).
- Docker isolation:
  - `--network=none`
  - CPU and memory limits
  - process limit (`--pids-limit`)
- API responses are `no-store` cached.

## Performance controls

- In-memory execution cache keyed by `(language, code, tests)` hash.
- Bounded execution queue to avoid resource spikes.
- CDN/browser cache headers for static assets.
- ISR-style static generation for dynamic learning pages with static params.

## Operational metadata surfaced to UI

- `x-runner-cache`: `HIT | MISS | BYPASS`
- `x-ratelimit-limit`
- `x-ratelimit-remaining`
- `x-ratelimit-reset`
- `x-runner-queue-ms`

## Scale path (next step)

Current storage is in-process memory (single-node friendly). For multi-instance deployment:

1. Move rate limiting to Redis (shared token bucket).
2. Move execution cache to Redis or Memcached.
3. Replace in-process queue with distributed queue (e.g. BullMQ/SQS workers).
4. Route execution workers separately from web nodes.
