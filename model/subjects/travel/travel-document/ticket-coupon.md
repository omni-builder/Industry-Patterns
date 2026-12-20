---
type: entity
title: "Ticket Coupon"
---

# Ticket Coupon

Subject: [Travel](../README.md). ABE: [Travel Document](README.md).

## Definition and detail

A ticketed entitlement for one transport Segment or service portion, such as a flight, rail, ferry, or coach leg, that is used, exchanged, or refunded on its own. The coupon carries the status the operating Supplier changes as the Traveler checks in, boards, and flies.

Logical attributes: Coupon Identifier; Ticket; Coupon Number (1 to 4 within its Ticket); Coupon Status; Segment; Traveler Assignment; Marketing Carrier and Flight; Booking Class; Fare Basis; Not Valid Before; Not Valid After; Baggage Allowance; Issuing Supplier (the validating carrier, in air travel); Control Holder (the carrier currently holding control of the coupon); Used At.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#ticket-coupon) | Ticket Coupon |
| IATA electronic ticketing | Flight Coupon; Coupon Status (open for use, airport control, checked in, lifted or boarded, flown, exchanged, refunded, void, suspended, irregular operations) |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Ticket](ticket.md) | contains | Ticket Coupon | 1:M | [travel](../../../../industry-patterns/travel.md) |
| Ticket Coupon | entitles | [Traveler Assignment](../booking/traveler-assignment.md) | M:1 | [travel](../../../../industry-patterns/travel.md) |
| [Electronic Miscellaneous Document](electronic-miscellaneous-document.md) | is associated with | Ticket Coupon | M:0..1 | [travel](../../../../industry-patterns/travel.md) |

## Lifecycle

The coupon status, as carriers exchange it:

- **Open for Use → Airport Control**: the operating carrier takes control of the coupon ahead of departure (typically within 24 to 72 hours).
- **Airport Control → Checked In → Boarded (Lifted) → Flown**: the Traveler checks in, boards, and the flight operates.
- **Checked In → Airport Control or Open for Use**: the Traveler is offloaded or the check-in is cancelled.
- **Airport Control → Irregular Operations**: the carrier transfers the coupon to another carrier for an involuntary reroute; that carrier then lifts it.
- **Open for Use → Exchanged**: used as value for a new Ticket.
- **Open for Use → Refunded**: its unused value is returned.
- **Open for Use → Void**: the Ticket is voided.
- **Open for Use → Suspended**: blocked by the carrier (for example under a fraud or payment investigation) until released.

Flown, Exchanged, Refunded, and Void are terminal.

## Operations

- control
- check-in
- board
- mark-flown
- exchange
- refund
- void
- suspend

## Integrity rules

1. Coupons are used in sequence: a carrier refuses a flight coupon while an earlier coupon of the same Ticket is still open, unless the fare conditions allow it or the earlier coupon is refunded or exchanged first.
2. Only a coupon in Open for Use may be exchanged, refunded, or voided; a coupon under airport control must first be returned by the operating carrier.
3. The coupon status is changed by the carrier that holds control of the coupon; the validating carrier sees the result but does not overwrite it.
4. A coupon is used only on the Segment it names, within its Not Valid Before and Not Valid After dates. Travel on another flight requires revalidation or reissue, except an involuntary reroute recorded as Irregular Operations.
5. A Flown coupon is final; it is never reopened.
