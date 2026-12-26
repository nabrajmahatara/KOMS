# KOMS API Changelog

All notable changes to the KOMS backend API are documented here. This follows [Keep a Changelog](https://keepachangelog.com/) conventions.

## [1.2.0] — 2026-12-24

### Added
- `GET /api/reports/date-range` — order statistics for a date range (owner/manager only)
- `GET /api/reports/table-occupancy` — live table occupancy summary (owner/manager only)
- `POST /api/feedback` — public endpoint for customer feedback submission
- `GET /api/feedback` — list all feedback entries (authenticated)
- Request ID middleware — every response includes `X-Request-Id` header for tracing
- API versioning middleware — `X-API-Version: 1.0.0` header on all responses
- Cache-control middleware — configurable HTTP caching per route
- Response time middleware — `X-Response-Time` header on all responses
- Structured request logger with status-based log levels (info/warn/error)
- Architecture Decision Records (ADR-001: middleware pattern, ADR-002: embedded subdocuments)

### Changed
- Upgraded error handling to use centralized `asyncHandler` wrapper
- Added input validation via `validateRequest` middleware using Joi schemas

### Fixed
- `responseTime.js` was calling `res.end()` after headers were already sent, causing `ERR_HTTP_HEADERS_SENT` crash on every request

## [1.1.0] — 2026-11-17

### Added
- Feedback module (model, controller, routes, service)
- Health check endpoint (`GET /health`)
- Rate limiting on all `/api` routes (100 req/15min)
- Compression middleware (gzip/deflate)
- Security headers via Helmet
- Seed data script for development setup
- Data validation on Mongoose schemas (menu items, orders, feedback)

### Fixed
- `OccupiedTablePickerPage.jsx` missing closing div and ternary expression (PR #1)

## [1.0.0] — 2026-09-01

### Added
- Initial release
- Authentication (register, login, JWT)
- Menu management (CRUD with image uploads)
- Order management (create, status updates, real-time via Socket.IO)
- Table management (status tracking, occupancy)
- Notification system (real-time via Socket.IO)
- Role-based access control (owner, manager, waiter, kitchen_staff, cashier)
- MongoDB Atlas integration via Mongoose
