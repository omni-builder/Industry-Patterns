---
type: entity
title: "Segment"
---

# Segment

Subject: [Travel](../README.md). ABE: [Traveler](README.md).

## Definition and detail

One ordered movement, stay, rental, activity, or other component of an Itinerary, on a dated [Service Instance](../scheduled-service/scheduled-service.md) where one exists. In air travel a Segment is one flight from boarding to final deplaning under one flight number; it is booked through a [Booking Item](../booking/booking-item.md), and each Traveler's place on it is a [Traveler Assignment](../booking/traveler-assignment.md).

Logical attributes: Segment Identifier; Segment Type; Sequence; Planned Start; Planned End; Origin or Location; Destination; Segment Status; Service Instance; Marketing Carrier and Flight Number; Operating Carrier and Flight Number; Booking Class; Cabin; Equipment; Married Segment Group; Number in Party.

Under a codeshare the marketing carrier sells the Segment under its flight number and the operating carrier flies it; both are recorded because check-in, baggage, and disruption handling follow the operating carrier while the fare and ticket follow the marketing and validating carriers. Segments sold together under one origin-and-destination availability are a married group.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#segment) | Segment |
| IATA reservations practice | Flight Segment; Reservation Booking Designator (booking class); Segment Status Code |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Itinerary](itinerary.md) | contains | Segment | 1:M ordered | [travel](../../../../industry-patterns/travel.md) |
| Segment | references | [Service Instance](../scheduled-service/scheduled-service.md) | M:0..1 | [travel](../../../../industry-patterns/travel.md) |
| Segment | connects through | [Connection](connection.md) | 1:M | [travel](../../../../industry-patterns/travel.md) |
| [Booking Item](../booking/booking-item.md) | books | Segment | 1:M | [travel](../../../../industry-patterns/travel.md) |
| [Traveler Assignment](../booking/traveler-assignment.md) | is for | Segment | M:1 | [travel](../../../../industry-patterns/travel.md) |
| [Fare Component](../booking/fare-component.md) | covers | Segment | 1:M | [travel](../../../../industry-patterns/travel.md) |

## Lifecycle

The Supplier's status for the Segment, as reservation systems exchange it (the status codes in brackets are the common air ones):

- **Requested → Confirmed (HK)**: the carrier sells the seats.
- **Requested → Waitlisted (HL) → Confirmed (KL, then HK)**: the waitlist clears.
- **Requested → Unable (UC, UN)**: the carrier cannot confirm, or the flight does not operate; the Segment must be removed or replaced.
- **Confirmed → Schedule Changed (TK)**: the carrier changes the time or flight; the Segment awaits acceptance, then returns to Confirmed.
- **Confirmed → Cancelled by Carrier (HX)**: the carrier cancels; the booker removes it and a [Disruption](../disruption/disruption.md) is assessed.
- **Confirmed → Cancelled (XX)**: the booker cancels.
- **Confirmed → Flown**: the Service Instance departs with the Travelers' coupons flown.

## Operations

- sell
- confirm
- waitlist
- record-schedule-change
- accept-schedule-change
- cancel

## Integrity rules

1. A Segment in Unable, Schedule Changed, or Cancelled by Carrier status cannot be ticketed or reissued until it is acted on (removed, replaced, or the change accepted); it must be acted on before the Booking's ticketing time limit.
2. Married Segments are changed or cancelled together; cancelling one of them cancels or reprices the whole group.
3. A Booking may not hold two confirmed Segments for the same Traveler whose times overlap; such duplicates are refused or cancelled by the carrier.
4. When marketing and operating carriers differ, both are shown to the Traveler before purchase, and check-in and baggage are governed by the operating carrier.
5. The number of seats confirmed on a Segment equals the number of Traveler Assignments with seats on it in the Booking.
