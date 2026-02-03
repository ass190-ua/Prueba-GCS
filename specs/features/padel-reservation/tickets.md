# Padel Reservation — Implementation Tickets

**Feature Slug**: `padel-reservation`
**Source of Truth**: [User Stories](file:///specs/features/padel-reservation/user-stories.md)
**Status**: Planning

---

## 0. Foundation & System Bootstrap (Prerequisites)
**Context**: Greenfield project. Infrastructure and Auth must be ready before functional stories.

#### Tickets for System Initialization
1. - [x] **PAD-SYS-000-INFRA-T01 — Repo & Docker Scaffolding**
   - **Type**: OTH (Infra)
   - **Description**: Initialize `backend/` (FastAPI) and `frontend/` (Vite) folders + `docker-compose.yml`. Configure Linters (Ruff, ESLint).
   - **Deliverables**: Working "Hello World" in Docker.

2. - [x] **PAD-SYS-000-DB-T02 — Database Setup & Auth Schema**
   - **Type**: DB
   - **Description**: Setup PostgreSQL container, Alembic, and `users` table.
   - **Scope**: `users` (id, email, password_hash, role).
   - **Dependencies**: T01

3. - [ ] **PAD-SYS-000-BE-T03 — Basic Auth API**
   - **Type**: BE
   - **Description**: Implement JWT Login, Register (optional/seed), and `/me` endpoint.
   - **Deliverables**: `POST /auth/token`, `GET /users/me`.

4. - [ ] **PAD-SYS-000-FE-T04 — App Shell & Auth UI**
   - **Type**: FE
   - **Description**: Setup React Query, Router, Tailwind, ShadCN. Implement Login page and Protected Route guard.
   - **Deliverables**: Login Screen, Main Layout.

---

## 1. Story: PAD-MEMBER-001 — View Availability
**Key Scenarios**: View availability for specific date, Navigate dates.

#### Tickets for PAD-MEMBER-001
1. - [ ] **PAD-MEMBER-001-DB-T05 — Courts & Reservations Model**
   - **Type**: DB
   - **Description**: Create `courts` table (seeds: Court 1-3) and `reservations` table structure.
   - **Scope**: `reservations` (id, court_id, user_id, start_time, end_time, status).

2. - [ ] **PAD-MEMBER-001-BE-T06 — Availability Endpoints**
   - **Type**: BE
   - **Description**: Endpoints to list courts and their availability for a given date range.
   - **Deliverables**: `GET /courts`, `GET /courts/availability?date=...`.

3. - [ ] **PAD-MEMBER-001-FE-T07 — Availability Calendar UI**
   - **Type**: FE
   - **Description**: Page showing courts and slots. Visual distinction for "Available" vs "Reserved".
   - **Dependencies**: T06

---

## 2. Story: PAD-MEMBER-002 — Book a Court
**Key Scenarios**: Successful booking, Prevent double booking, Exceeding quota.

#### Tickets for PAD-MEMBER-002
1. - [ ] **PAD-MEMBER-002-BE-T08 — Booking Logic & Validations**
   - **Type**: BE
   - **Description**: Endpoint to create a reservation. enforce "1 per day" and transaction isolation for "No Overlap".
   - **Deliverables**: `POST /reservations`.
   - **Security**: Must validate `user_id` from Token.

2. - [ ] **PAD-MEMBER-002-FE-T09 — Booking Action UI**
   - **Type**: FE
   - **Description**: Click on a slot -> Confirm Modal -> Optimistic update or refetch. Handle errors (Quota/Taken).

---

## 3. Story: PAD-MEMBER-003 — View My Reservations
**Key Scenarios**: List active bookings.

#### Tickets for PAD-MEMBER-003
1. - [ ] **PAD-MEMBER-003-BE-T10 — Member Reservation List**
   - **Type**: BE
   - **Description**: Endpoint to get legitimate bookings for the logged-in user.
   - **Deliverables**: `GET /users/me/reservations`.

2. - [ ] **PAD-MEMBER-003-FE-T11 — My Reservations Page**
   - **Type**: FE
   - **Description**: Simple list view of own upcoming bookings.

---

## 4. Story: PAD-MEMBER-004 — Cancel Own Reservation
**Key Scenarios**: Cancel successfully, Cancel too late (if logic applies).

#### Tickets for PAD-MEMBER-004
1. - [ ] **PAD-MEMBER-004-BE-T12 — Cancellation Endpoint**
   - **Type**: BE
   - **Description**: Logic to cancel own booking. Validate ownership.
   - **Deliverables**: `DELETE /reservations/{id}` or `PUT /.../cancel`.

2. - [ ] **PAD-MEMBER-004-FE-T13 — Cancel Button & Confirmation**
   - **Type**: FE
   - **Description**: Add Cancel button to "My Reservations".

---

## 5. Story: PAD-ADMIN-001 — Manage All Reservations
**Key Scenarios**: Admin cancels member booking.

#### Tickets for PAD-ADMIN-001
1. - [ ] **PAD-ADMIN-001-BE-T14 — Admin Management API**
   - **Type**: BE
   - **Description**: Endpoints to view ALL reservations and cancel ANY reservation (bypass ownership check for Admin).
   - **Security**: Strict Role Check (`ADMIN`).

2. - [ ] **PAD-ADMIN-001-FE-T15 — Admin Dashboard**
   - **Type**: FE
   - **Description**: Admin-only view to see full schedule and cancel user bookings.
