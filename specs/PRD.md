# Product Requirements Document (PRD)

## 1. Product Context
**Product Name:** Community Management System (GAIA Template Implementation)
**Vision:** A comprehensive platform for managing community resources, services, and member interactions, starting with sports facility management.

---

## 2. Core Entities / Roles / Actors

### 2.1 Actors
- **Member (`MEMBER`)**: A resident or verified community member who can book facilities and access community services.
- **Administrator (`ADMIN`)**: A system manager who oversees reservations, manages resources (courts), and handles user accounts.

---

## 3. High-Level Rules and Permissions

### 3.1 Access Levels
- **Public**: Login page, general information (if exposed).
- **Authenticated (`MEMBER` class)**:
    - Can view availability of resources.
    - Can create own reservations.
    - Can cancel own reservations (within rules).
- **Admin (`ADMIN` class)**:
    - Can manage all reservations (create/cancel on behalf of others).
    - Can configure resource rules (opening hours, max bookings).

---

## 4. Requirements and Constraints

### 4.1 Security / Compliance
- **Authentication**: Secure login required for all operations.
- **Data Protection**: Member data must be handled according to privacy standards (GDPR-like compliance).
- **Audit**: Critical actions (cancellations by admin) should be logged.

### 4.2 Technical Constraints
- **Stack**: React (Frontend) + FastAPI (Backend) per GAIA template.
- **Database**: PostgreSQL with correct transactional isolation to prevent double bookings.

---

## 5. Feature Summaries

### 5.1 Padel Court Reservation (`padel-reservation`)
**Overview:** A booking system allowing community members to view availability and reserve padel courts. It ensures fair access by enforcing quotas (1 booking/day) and preventing conflicts (no double bookings).

#### Core Entities
- **Member (`MEMBER`)**: Can book courts and view availability.
- **Admin (`ADMIN`)**: Can manage all reservations and resolve disputes.

#### High-Level Rules
- **Authenticated+**: Must be logged in to book.
- **Quota Enforced**: Max 1 booking per day per member.
- **Conflict Free**: No overlapping reservations allowed.

#### Key Constraints
- **Security**: Access control validated at API level.
- **Concurrency**: Database transactions must prevent race conditions.

