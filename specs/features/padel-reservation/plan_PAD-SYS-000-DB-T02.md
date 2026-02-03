# PAD-SYS-000-DB-T02 — Implementation Plan

**Source ticket**: `specs/features/padel-reservation/tickets.md` → **PAD-SYS-000-DB-T02**
**Related user story**: N/A (System Bootstrap)
**Plan version**: v1.0
**Traceability**: PAD-SYS-000-DB-T02

---

## 1) Context & Objective
- **Ticket summary**: Configure the implementation for PostgreSQL persistence. Initialize Alembic for schema migrations and create the `users` table as the foundation for Authentication.
- **Impacted entities/tables**: `users`.
- **Impacted services/modules**: `backend/app/core/db.py`, `backend/app/infrastructure/models/`, `backend/alembic/`.
- **Impacted tests**: DB Connection integration tests.

## 2) Scope
- **In scope**:
    -   Configure `backend/app/core/config.py` (Settings with Pydantic).
    -   Configure `backend/app/core/db.py` (SQLAlchemy Engine & Session).
    -   Initialize Alembic in `backend/alembic`.
    -   Define `User` model (SQLAlchemy) in `infrastructure/models/user.py`.
    -   Generate and apply migration `001_create_users_table`.
- **Out of scope**:
    -   endpoints for User CRUD (T03).
    -   repositories (T03).
- **Assumptions**: Postgres container is healthy (verified in T01).

## 3) Detailed Work Plan

### 3.1 Test-first sequencing
1.  **Define Verification**:
    -   Create a script `scripts/test_db_connection.py` that tries to connect to `DATABASE_URL` using SQLAlchemy and execute `SELECT 1`.
    -   Use `alembic current` to verify migration state.
2.  **Implementation**:
    -   Setup Config & DB Session.
    -   Init Alembic.
    -   Create User Model.
    -   Generate Migration.
    -   Apply Migration.
3.  **Refactor**: Ensure clean separation of config.

### 3.2 NFR hooks
-   **Security**: Ensure `DATABASE_URL` is read from env vars, not hardcoded.
-   **Consistency**: Use UTC for timestamps.

## 4) Atomic Task Breakdown

### Task 1: Core Configuration (Settings & DB)
-   **Purpose**: Centralize Env vars and DB connection logic.
-   **Artifacts impacted**: `backend/app/core/config.py`, `backend/app/core/db.py`.
-   **Test types**: Unit/Manual.
-   **BDD Acceptance**:
    -   Given env vars are set
    -   When I import `settings`
    -   Then `settings.DATABASE_URL` is correct.

### Task 2: Alembic Initialization
-   **Purpose**: Enable schema version control.
-   **Artifacts impacted**: `backend/alembic/`, `backend/alembic.ini`.
-   **Test types**: Manual.
-   **BDD Acceptance**:
    -   Given I run `alembic current`
    -   Then it executes without error (even if no head).

### Task 3: User Model & Migration
-   **Purpose**: Create the first table.
-   **Artifacts impacted**: `backend/app/infrastructure/models/user.py`, `backend/alembic/versions/*`.
-   **Test types**: Integration.
-   **BDD Acceptance**:
    -   Given the User model defined
    -   When I run `alembic upgrade head`
    -   Then the `users` table exists in Postgres.

