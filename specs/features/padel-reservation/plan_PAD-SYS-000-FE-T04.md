# PAD-SYS-000-FE-T04 — Implementation Plan

**Source ticket**: `specs/features/padel-reservation/tickets.md` → **PAD-SYS-000-FE-T04**
**Related user story**: N/A (System Bootstrap)
**Plan version**: v1.0
**Traceability**: PAD-SYS-000-FE-T04

---

## 1) Context & Objective
- **Ticket summary**: Bootstrap the Frontend Application Shell and Authentication UI.
- **Deliverables**:
    -   Operational `AppRouter` with Public/Protected guards.
    -   `AuthProvider` context for Token management.
    -   Login Page (`/login`) integrated with Backend API.
    -   Main App Shell (Layout) for authenticated users.
-   **Impacted modules**: `frontend/src/app`, `frontend/src/features/auth`, `frontend/src/api`.

## 2) Scope
- **In scope**:
    -   **Dependencies**: `react-hook-form`, `zod`, `@hookform/resolvers`, `jwt-decode`.
    -   **Core**: `lib/utils.ts` (cn), `api/http.ts` (Axios interceptors).
    -   **Providers**: `QueryClientProvider`, `AuthProvider`.
    -   **Router**: `react-router-dom` setup with Layouts.
    -   **UI**: Minimal ShadCN components (`Button`, `Input`, `Card`, `Label`, `Form`).
    -   **Feature**: Login Page & Form.
-   **Out of scope**:
    -   Registration Page.
    -   Complex Dashboard Widgets (Placeholder only).
    -   Dark mode toggle (Basic support only).

## 3) Detailed Work Plan

### 3.1 Test-first sequencing
1.  **Define Verification**:
    -   Manual Verification: Open `/login`, enter `test@example.com` / `password`.
    -   Expectation: Successful network request, Token stored in localStorage, Redirect to `/` (Dashboard).
    -   Verify Logout works (clears token).

### 3.2 Architecture Components
-   **Structure**: Follows `techstack-frontend.md` (`src/app`, `src/features`, `src/components/ui`).
-   **State**: `AuthProvider` stores `token` and `user` (decoded from token or fetched via `/me`).
-   **Styling**: Tailwind + ShadCN (Manually added necessary components to avoid CLI prompts).

## 4) Atomic Task Breakdown

### Task 1: Foundation & Dependencies
-   **Purpose**: Install tools and setup helpers.
-   **Actions**:
    -   Install `react-hook-form`, `zod`, `@hookform/resolvers`, `jwt-decode`.
    -   Create `src/lib/utils.ts` (`cn` helper).
    -   Create `src/components/ui` base components (Button, Input, Label, Card).

### Task 2: API & Auth Provider
-   **Purpose**: Connectivity and State.
-   **Actions**:
    -   Create `src/api/http.ts` (Axios instance).
    -   Create `src/features/auth/api/auth.ts` (Login endpoint wrapper).
    -   Create `src/app/providers/AuthProvider.tsx` (Context).

### Task 3: Router & Layout
-   **Purpose**: Navigation structure.
-   **Actions**:
    -   Create `src/app/layout/MainLayout.tsx` (Header + Sidebar + Outlet).
    -   Create `src/app/layout/AuthLayout.tsx` (Centered box).
    -   Create `src/app/router/AppRouter.tsx` (Define routes).
    -   Create `src/app/router/ProtectedRoute.tsx`.

### Task 4: Login Feature
-   **Purpose**: User Interface for authentication.
-   **Actions**:
    -   Create `src/features/auth/components/LoginForm.tsx` (RHF + Zod).
    -   Create `src/features/auth/pages/LoginPage.tsx`.

### Task 5: Integration & Verification
-   **Purpose**: Assembly.
-   **Actions**:
    -   Update `src/App.tsx` and `src/main.tsx` to mount Providers.
    -   Manual Test: Login flow.
