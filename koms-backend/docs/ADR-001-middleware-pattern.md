# ADR-001: Express Middleware Pattern for Cross-Cutting Concerns

## Status
Accepted

## Context
KOMS backend needs consistent handling of authentication, rate limiting, request logging, error handling, input validation, and caching across all API routes. We evaluated three approaches:

1. **Inline logic in each controller** — repeat auth checks, logging, validation in every handler
2. **Decorator/wrapper functions** — wrap each controller function with higher-order functions
3. **Express middleware chain** — use `app.use()` and route-level middleware for shared concerns

## Decision
We chose **Express middleware chain** (option 3).

Each concern is a standalone middleware file in `src/middlewares/`:
- `auth.middleware.js` — JWT verification and role-based access control
- `rateLimiter.js` — express-rate-limit to prevent API abuse
- `requestLogger.js` — structured logging of every request (method, path, status, timing)
- `responseTime.js` — adds X-Response-Time header using process.hrtime
- `validateRequest.js` — Joi schema validation with consistent error format
- `cacheControl.js` — HTTP cache headers based on route configuration
- `compression.js` — gzip/deflate response compression
- `error.middleware.js` — central error handler converting ApiError to JSON responses
- `securityHeaders.js` — Helmet-based security headers
- `apiVersioning.js` — API version tracking via headers

## Consequences

### Benefits
- **Separation of concerns** — each middleware does one thing, testable in isolation
- **Consistent behaviour** — every route gets logging, auth, error handling without developer effort
- **Composable** — route-level middleware can be mixed (e.g. auth + role check + validation)
- **Easy to add** — new cross-cutting concern = new middleware file + one line in app.js

### Trade-offs
- **Execution order matters** — middleware runs in registration order; responseTime must come before routes
- **Debugging** — request flows through many layers, harder to trace than inline code
- **Performance** — each middleware adds overhead (measured at <1ms per middleware via responseTime)

## Alternatives Rejected
- **Inline**: Would duplicate auth/logging code across 20+ controllers, violating DRY
- **Decorators**: Not native to Express; would need a custom framework layer
