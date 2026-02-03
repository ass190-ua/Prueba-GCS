# PAD-SYS-000-INFRA-T01 — Implementation Plan

**Source ticket**: `specs/features/padel-reservation/tickets.md` → **PAD-SYS-000-INFRA-T01**
**Related user story**: N/A (System Bootstrap)
**Plan version**: v1.0
**Traceability**: PAD-SYS-000-INFRA-T01

---

## 1) Context & Objective
- **Ticket summary**: Initialize the repository structure for a greenfield project. Scaffold Backend (FastAPI), Frontend (Vite/React), and orchestrate them with Docker Compose.
- **Impacted entities/tables**: N/A (Infrastructure).
- **Impacted services/modules**: Entire System (`backend`, `frontend`, `database`).
- **Impacted tests**: Smoke tests (Container health checks).

## 2) Scope
- **In scope**:
    - Create `backend/` directory with clean architecture structure (Hexagonal).
    - Create `frontend/` directory with Vite + React + TypeScript structure.
    - Create `docker-compose.yml` for Backend, Frontend, and Postgres.
    - Configure basic linters (Ruff for BE, ESLint for FE).
    - Ensure `docker compose up` works and services are reachable.
- **Out of scope**:
    - Database schema creation (T02).
    - Authentication logic (T03).
    - UI implementation (T04).
- **Assumptions**: Required ports (8000, 5173/5188, 5432) are free on host.

## 3) Detailed Work Plan

### 3.1 Test-first sequencing
1.  **Define Verification**: Since this is infrastructure, "tests" are "can it run?".
    -   Script to check if `http://localhost:8005/health` (Backend) responds.
    -   Script to check if `http://localhost:5188` (Frontend) returns HTML.
2.  **Implementation**:
    -   Scaffold directories.
    -   Add `main.py` and `App.tsx`.
    -   Add `Dockerfile`s.
    -   Add `docker-compose.yml`.
3.  **Refactor**: Adjust configurations if startup fails.

### 3.2 NFR hooks
-   **Observability**: Configure basic logging in Backend to stdout (for Docker logs).
-   **Security**: Do not commit `.env` files. Add `.gitignore`.

## 4) Atomic Task Breakdown

### Task 1: Scaffolding Backend (FastAPI)
-   **Purpose**: Create the API foundation.
-   **Artifacts impacted**: `backend/app/`, `backend/Dockerfile`, `backend/pyproject.toml`.
-   **Test types**: Manual (Build check).
-   **BDD Acceptance**:
    -   Given I have the backend code
    -   When I run `docker build` in `backend/`
    -   Then access `GET /health` returns `200 OK`.

### Task 2: Scaffolding Frontend (Vite+React)
-   **Purpose**: Create the UI foundation.
-   **Artifacts impacted**: `frontend/src/`, `frontend/Dockerfile`, `frontend/package.json`.
-   **Test types**: Manual (Build check).
-   **BDD Acceptance**:
    -   Given I have the frontend code
    -   When I run `docker build` in `frontend/`
    -   Then access `GET /` returns the React App index.

### Task 3: Orchestration (Docker Compose)
-   **Purpose**: Run the full stack locally with one command.
-   **Artifacts impacted**: `docker-compose.yml`.
-   **Test types**: Integration.
-   **BDD Acceptance**:
    -   Given I have `docker-compose.yml`
    -   When I run `docker compose up -d`
    -   Then 3 containers (fw, be, db) are running (Status: Up).

### Task 4: Linting & Git Configuration
-   **Purpose**: Enforce code quality from day 1.
-   **Artifacts impacted**: `.gitignore`, `backend/ruff.toml`, `frontend/.eslintrc.cjs`.
-   **Test types**: Static Analysis.
-   **BDD Acceptance**:
    -   Given I run `ruff check .` in backend
    -   Then it passes or reports errors.

