# User Stories: Padel Court Reservation (`padel-reservation`)

**Context:** The `padel-reservation` feature allows community members to book sport courts transparently.
**Traceability:** Linked to [Feature Description](file:///specs/features/padel-reservation/feature-descr.md).

---

## Stories for Member (`MEMBER`)

### `PAD-MEMBER-001` View Padel Courts Availability
**As a** Member
**I want to** see which courts are available at a specific date and time
**So that** I can plan my game.

#### Acceptance Criteria

**Scenario 1: View availability for a specific date**
- **Given** I am logged in as a `MEMBER`
- **When** I select a date (e.g., "Tomorrow")
- **Then** I see a list of all padel courts
- **And** for each court, I see slots with their status (Available/Reserved)

**Scenario 2: Navigate dates**
- **Given** I am viewing the availability calendar
- **When** I switch to the next day
- **Then** the slots availability is updated for that day

---

### `PAD-MEMBER-002` Book a Court
**As a** Member
**I want to** book an available court slot
**So that** I can secure my playtime.

#### Acceptance Criteria

**Scenario 1: Successful booking (Happy Path)**
- **Given** I am logged in as a `MEMBER`
- **And** the slot "Court 1" at "18:00" tomorrow is "Available"
- **And** I have no other active bookings for that day
- **When** I confirm the reservation for "Court 1" at "18:00"
- **Then** the system confirms the booking "Success"
- **And** the slot status changes to "Reserved"

**Scenario 2: Prevent double booking (Concurrency)**
- **Given** I try to book "Court 1" at "19:00"
- **But** another user has confirmed the booking milliseconds before
- **When** I submit my request
- **Then** I receive an error "Slot already taken"
- **And** the booking is not created

**Scenario 3: Exceeding daily quota**
- **Given** I already have an active reservation for "Tomorrow"
- **When** I try to book another slot for "Tomorrow"
- **Then** I receive an error "Quota exceeded: Max 1 booking per day"
- **And** the 2nd booking is not created

---

### `PAD-MEMBER-003` View My Reservations
**As a** Member
**I want to** see a list of my upcoming and past bookings
**So that** I can remember when I have to play.

#### Acceptance Criteria

**Scenario 1: List active bookings**
- **Given** I have 2 upcoming bookings
- **When** I go to "My Reservations"
- **Then** I see the 2 bookings with Date, Time, and Court Name

---

### `PAD-MEMBER-004` Cancel Own Reservation
**As a** Member
**I want to** cancel a reservation I made
**So that** I release the court for other neighbors.

#### Acceptance Criteria

**Scenario 1: Cancel successfully**
- **Given** I have a booking for "Tomorrow" at "10:00"
- **When** I click "Cancel" on that booking
- **Then** the booking is removed from my list
- **And** the slot becomes "Available" again for others

**Scenario 2: Cancel too late (Optional logic/Assumption)**
- *Assumption: Cancellations allowed up to start time.*
- **Given** the booking time has already passed
- **When** I view the booking
- **Then** I cannot cancel it

---

## Stories for Admin (`ADMIN`)

### `PAD-ADMIN-001` Manage All Reservations
**As an** Admin
**I want to** view and cancel any reservation
**So that** I can resolve disputes or block courts for maintenance.

#### Acceptance Criteria

**Scenario 1: Admin cancels member booking**
- **Given** I am logged in as `ADMIN`
- **And** there is a booking by "User A"
- **When** I cancel "User A"'s booking
- **Then** the booking is cancelled
- **And** the slot becomes available
