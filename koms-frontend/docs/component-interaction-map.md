# KOMS Frontend — Component Interaction Map

This document describes how React components communicate with each other, the backend API, and shared state. It serves as a reference for developers joining the project.

## Data Flow Overview

```
User Action → Component → Hook/Context → API Call → Backend → MongoDB
     ↑                                                    ↓
     └────────── Re-render ← State Update ← Response ←────┘
```

## State Management Layers

| Layer | Mechanism | Scope | Example |
|-------|-----------|-------|---------|
| Local state | `useState` | Single component | Form inputs, toggles, loading flags |
| Custom hooks | `useState` + `useEffect` | Reusable logic | `useApi`, `useDebounce`, `useLocalStorage` |
| Context | `createContext` + `useContext` | Component subtree | Auth state, theme, socket connection |
| URL state | React Router `useParams`, `useSearchParams` | Route-driven | Current order ID, active tab |
| Server state | API calls via `useApi` | Backend-synced | Orders list, menu items, tables |

## Key Component Interactions

### 1. Authentication Flow
```
LoginPage
  └→ useApi('/api/auth/login', POST)
       └→ AuthContext.setUser(response.user)
            └→ ProtectedRoute checks AuthContext
                 └→ Renders DashboardPage or redirects to /login
```

### 2. Order Creation Flow
```
TablePage (select table)
  └→ MenuPage (pick items, set quantities)
       └→ useApi('/api/orders', POST) with { table, items }
            └→ Socket.IO emits 'new-order'
                 └→ KitchenPage receives via useSocketEvent('new-order')
                      └→ Order card appears in kitchen queue
```

### 3. Real-Time Updates
```
Socket.IO Server (backend)
  ├→ useSocketEvent('order-status-changed') → OrdersPage re-fetches
  ├→ useSocketEvent('new-notification') → NotificationBell increments badge
  └→ useSocketEvent('table-status-changed') → TablePage updates status
```

### 4. Feedback Submission
```
FeedbackPage
  └→ Validates rating (1-5) and comment
       └→ useApi('/api/feedback', POST)
            └→ Shows success toast
            └→ FeedbackList re-fetches to show new entry
```

## Shared Hooks

| Hook | Purpose | Used By |
|------|---------|---------|
| `useApi` | Fetch wrapper with loading/error state | All pages |
| `useDebounce` | Delay value updates (search input) | SearchInput, MenuPage |
| `useLocalStorage` | Persist values across sessions | ThemeToggle, user preferences |
| `useOnlineStatus` | Detect network connectivity | OfflineBanner, NetworkStatusIndicator |
| `useSocketEvent` | Subscribe to Socket.IO events | KitchenPage, OrdersPage, NotificationBell |
| `usePageTitle` | Set document title per route | All pages |
| `useMediaQuery` | Responsive breakpoints | Navigation, layout components |
| `useClipboard` | Copy text with auto-reset | CopyButton, order ID sharing |
| `useKeyPress` | Keyboard shortcut handler | SearchInput (Escape to clear) |
| `useInterval` | Polling with cleanup | Dashboard auto-refresh |

## Error Handling Chain

```
API error (4xx/5xx)
  → useApi catches → sets error state
    → Component renders ErrorBoundary fallback
      → User sees friendly message + retry button
        → Retry triggers re-fetch
```

Unhandled errors bubble to the top-level ErrorBoundary in App.jsx, which shows a generic error page and logs to console.
