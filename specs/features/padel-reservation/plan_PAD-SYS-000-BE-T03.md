# PAD-SYS-000-BE-T03 — Implementation Plan

**Source ticket**: `specs/features/padel-reservation/tickets.md` → **PAD-SYS-000-BE-T03**
**Related user story**: N/A (System Bootstrap)
**Plan version**: v1.0
**Traceability**: PAD-SYS-000-BE-T03

---

## 1) Context & Objective
- **Ticket summary**: Implement Basic Authentication using JWT (OAuth2 Password Bearer).
- **Deliverables**:
    -   `POST /auth/token`: Exchange credentials for Access Token.
    -   `GET /users/me`: Retrieve current authenticated user profile.
-   **Impacted modules**: `backend/app/core/security.py`, `backend/app/infrastructure/repositories`, `backend/app/presentation`.

## 2) Scope
- **In scope**:
    -   Security Utils (Hashing, JWT).
    -   UserRepository (Find by email).
    -   AuthService (Authenticate, Create Token).
    -   API Routers (Auth, Users).
    -   Pydantic Schemas (Token, UserProfile).
    -   Seeding script (to create initial user for testing).
- **Out of scope**:
    -   Public Registration endpoint (User creation driven by Admin/Seed for now).
    -   Role-based guards (Basic `get_current_user` is enough for now).

## 3) Detailed Work Plan

### 3.1 Test-first sequencing
1.  **Define Verification**:
    -   Create `scripts/seed_db.py` to insert a test user (`test@example.com` / `password`).
    -   Use `curl` to POST `/auth/token` and get a Bearer token.
    -   Use `curl` to GET `/users/me` with the token.
    -   Unit tests for `verify_password` and `create_access_token`.

### 3.2 Architecture Components
-   **Core**: `security.py` (Passlib + Python-Jose).
-   **Infrastructure**: `UserRepository` implementation (SQLAlchemy).
-   **Application**: `AuthService` (orchestrates Repo + Security).
-   **Presentation**: `auth.py`, `users.py` routers + `deps.py` (FastAPI dependency for `get_current_user`).

## 4) Atomic Task Breakdown

### Task 1: Security Core & Schemas
-   **Purpose**: Hashing logic and Pydantic models.
-   **Files**: `backend/app/core/security.py`, `backend/app/presentation/schemas/auth.py`, `backend/app/presentation/schemas/user.py`.
-   **Description**: configure `pwd_context`, JWT functions, and `Token` schema.

### Task 2: Repository Layer
-   **Purpose**: DB Access.
-   **Files**: `backend/app/infrastructure/repositories/user_repository.py`.
-   **Description**: `get_by_email` method.

### Task 3: Application Service
-   **Purpose**: Business Logic for Authentication.
-   **Files**: `backend/app/application/auth_service.py`.
-   **Description**: `authenticate_user(email, password)`.

### Task 4: Presentation & Dependencies
-   **Purpose**: API Endpoints.
-   **Files**: `backend/app/presentation/api/deps.py`, `backend/app/presentation/api/v1/routers/auth.py`, `backend/app/presentation/api/v1/routers/users.py`.
-   **Description**: Implement `/token` (OAuth2 spec) and `/me` (Protected). Mount in `main.py`.

### Task 5: Verification (Seed & Test)
-   **Purpose**: Prove it works.
-   **Files**: `scripts/seed_db.py`.
-   **Description**: Insert a user, run server, request token.
