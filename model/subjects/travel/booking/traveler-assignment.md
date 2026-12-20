---
type: entity
title: "Traveler Assignment"
---

# Traveler Assignment

Subject: [Travel](../README.md). ABE: [Booking](README.md).

Also known as: Passenger Segment (air); Guest Assignment (lodging).

## Definition and detail

The place of one [Traveler](../traveler/traveler.md) on one booked [Segment](../traveler/segment.md) or service portion of a [Booking Item](booking-item.md): what that Traveler holds there (class, seat, special service requests), the coupon that entitles them, and whether they checked in, boarded, or failed to show. Tickets, seats, special service requests, check-in, and no-show rules all attach here, not to the Booking or the Segment as a whole.

Logical attributes: Traveler Assignment Identifier; Traveler; Booking Item; Segment; Passenger Type (adult, child, infant); Accompanying Adult (for an infant without a seat); Booking Class; Fare Basis; Seat; Special Service Requests (wheelchair, meal, unaccompanied minor, pet, extra seat); Loyalty Account Reference; Advance Passenger Information Reference (the [Traveler Document](../traveler/traveler-document.md) supplied); Check-in Status; Ticket Coupon.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#traveler-assignment) | Traveler Assignment |
| IATA reservations practice | Passenger–segment association; Special Service Request (SSR) |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Booking Item](booking-item.md) | receives | Traveler Assignment | 1:M | [travel](../../../../industry-patterns/travel.md) |
| Traveler Assignment | assigns | [Traveler](../traveler/traveler.md) | M:1 | [travel](../../../../industry-patterns/travel.md) |
| Traveler Assignment | is for | [Segment](../traveler/segment.md) | M:1 | [travel](../../../../industry-patterns/travel.md) |
| [Ticket Coupon](../travel-document/ticket-coupon.md) | entitles | Traveler Assignment | M:1 | [travel](../../../../industry-patterns/travel.md) |

## Lifecycle

- **Booked → Checked In**: the Traveler checks in with an open coupon and the required documents.
- **Checked In → Boarded → Flown** (or **Used** for non-air): the operating Supplier records boarding and completion.
- **Checked In → Offloaded**: removed after check-in (missed boarding, document problem, or operational reason); the coupon returns to open or airport control.
- **Booked or Checked In → Denied Boarding**: the Supplier refuses carriage on an oversold or downgraded service; a [Disruption](../disruption/disruption.md) is recorded for the Traveler.
- **Booked → No-Show**: the Traveler did not check in or did not board by departure.
- **Booked → Cancelled**: the Traveler's place on the Segment is cancelled.

Flown, Used, No-Show, Denied Boarding, and Cancelled are terminal for this assignment; a replacement creates a new Traveler Assignment.

## Operations

- assign
- assign-seat
- request-special-service
- check-in
- board
- offload
- deny-boarding
- record-no-show

## Integrity rules

1. A Booking holds at most one Traveler Assignment per Traveler per Segment.
2. An infant travelling without a seat is assigned with exactly one accompanying adult on the same Segment; an adult accompanies at most one such infant.
3. Check-in is refused unless the Traveler has an open [Ticket Coupon](../travel-document/ticket-coupon.md) for this Segment, any required associated [EMD](../travel-document/electronic-miscellaneous-document.md) (a paid seat or bag), and the travel documents the destination and transit points require; for international travel the advance passenger information must be supplied first.
4. The name on the assignment must match the Traveler Document. A change of name transfers the entitlement to another person and is refused unless the fare rule permits it; a spelling correction is accepted within the carrier's stated limit.
5. When a Traveler is recorded as No-Show on a Segment, the carrier cancels that Traveler's later Segments of the same journey in the Booking (downline cancellation) unless the Traveler contacted the carrier before departure; the fare rule's no-show fee applies when the ticket is later changed or refunded.
6. A special service request that needs the Supplier's confirmation (wheelchair, unaccompanied minor, pet in cabin) counts only once the Supplier confirms it.
