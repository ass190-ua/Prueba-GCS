# Feature Description: Padel Court Reservation

## 0) Feature Name & Summary
**Feature Name:** Padel Court Reservation

**Executive Summary:**
- **Problem:** Residents currently lack a transparent and fair way to book padel courts, likely relying on manual or disjointed methods.
- **Opportunity:** Automate the reservation process to ensure fairness, reduce conflict, and improve utilization of the courts.
- **Expected Outcome:** A self-service system where members can book courts equitably, eliminating double-bookings and enforcing usage limits.

**Fit with Vision:**
Central component of the "Community Management System", providing immediate tangible value to residents by managing a shared limited resource.

---

## 1) Description of the feature
A digital booking system that allows community members (`MEMBER`) to view the availability of padel courts and secure a reservation for a specific date and time slot. The system strictly enforces availability rules to prevent conflicts and usage quotas to ensure fair access for all neighbors.

---

## 2) Users/Roles & Impacted Personas

| Role/Persona | Key Objectives | Tasks / Jobs-to-be-done | Current Pain | Stakeholders |
|---|---|---|---|---|
| `MEMBER` (Neighbor) | Play padel at a convenient time | Check availability, Book a court, Cancel if needed | Uncertainty of availability, Double bookings | HOA / Community Board |
| `ADMIN` | Ensure smooth operation | Resolve conflicts, Cancel bookings, Block courts for maintenance | Managing disputes manually | Community Board |

---

## 3) Problem / Opportunity Statement
**Context:** The community has shared padel courts with high demand.
**Problem Statement:** Our `MEMBER`s experience frustration and disputes when trying to reserve courts due to lack of visibility and strict enforcement, which causes community friction.
**Why Now:** To modernize community services and maintain order in shared facility usage.

---

## 4) Objectives & Business Outcomes

| Objective / Outcome | KPI / Metric | Baseline | Target | Time Horizon | Measurement Method |
|---|---|---|---|---|---|
| Fair access to courts | % of unique members booking per month | N/A | > 40% of active players | Q1 | Booking logs |
| Eliminate double bookings | # of conflicted bookings | > 0 | 0 | Immediately | System constraints |
| Reduce admin overhead | Hrs/week spent on booking mgmt | Manual | < 1 hr | Q1 | Self-reported |

---

## 5) Scope (In/Out)

**In scope:**
- View list of padel courts.
- View availability calendar/slots for each court.
- Create a reservation for a specific user, court, date, and start time.
- **Validation 1:** Prevent booking if the slot is already taken (Overlap prevention).
- **Validation 2:** Max 1 active booking per day per member.
- List "My Reservations" for a logged-in member.

**Out of scope:**
- Payment processing (initially free or paid offline).
- Guest bookings (only Members for now).
- Waitlist functionality.
- Recurring bookings (fixed weekly slots).

**Key Assumptions:**
- Slots are fixed duration (e.g., 90 minutes) or selectable? *Assumption: Fixed 90-minute slots or 60-minute blocks.*
- Courts are identified by ID/Name.

**Dependencies:**
- User Authentication system (Members must stay logged in).

---

## 6) Non-Functional Requirements (NFRs)

### 6.1 Security & Privacy
- **Access Control:** Only authenticated `MEMBER`s can book. `ADMIN`s can manage all.
- **Data Integrity:** Prevent race conditions on concurrent bookings for the same slot (Transaction isolation).

### 6.2 Performance
- **Availability Check:** Must return available slots in < 200ms.

### 6.3 Rules Engine
- **Business Logic:** The "1 booking per day" and "No double booking" rules must be enforced at the Backend/Database level, not just Frontend.

