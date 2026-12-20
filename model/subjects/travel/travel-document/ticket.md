---
type: entity
title: "Ticket"
---

# Ticket

Subject: [Travel](../README.md). ABE: [Travel Document](README.md).

Specializes: [Travel Document](travel-document.md). Inherit its meaning; apply the refinements below in this context.

Also known as: Electronic Ticket (IATA).

## Definition and detail

The document, issued by or on behalf of a validating carrier to one Traveler, that records the fare paid for a transport journey and entitles that Traveler to each Segment through one [Ticket Coupon](ticket-coupon.md) per Segment. The ticket holds the money; the coupons hold the right to travel.

Logical attributes: Ticket Number (the validating carrier's three-digit accounting code followed by a ten-digit serial); Conjunction Ticket Numbers; Validating Carrier; Traveler; Booking; Issue Date; Issuing Office; Fare Calculation; Base Fare; Equivalent Fare Paid; Taxes, Fees, and Carrier Charges; Total Amount; Currency; Form of Payment; Endorsements and Restrictions; Tour Code; Commission; Original Issue (the ticket it was exchanged from, with date and place); Ticket Status.

The Ticket Status is derived from its coupons: Open while any coupon is open, Used when all are flown, and otherwise as the coupons show.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#ticket) | Ticket |
| IATA ticketing | Electronic Ticket; Conjunction Ticket; Validating Carrier; Fare Calculation |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Ticket | contains | [Ticket Coupon](ticket-coupon.md) | 1:M | [travel](../../../../industry-patterns/travel.md) |
| Ticket | is issued to | [Traveler](../traveler/traveler.md) | M:1 | [travel](../../../../industry-patterns/travel.md) |
| Ticket | is exchanged for | Ticket | M:M | [travel](../../../../industry-patterns/travel.md) |
| [Booking Change](../booking/booking-change.md) | reissues | Ticket | 1:M | [travel](../../../../industry-patterns/travel.md) |

## Lifecycle

- **Issued → Partially Used → Used**: coupons are flown in sequence.
- **Issued → Voided**: voided on the day of issue before it is reported for settlement; all coupons become Void.
- **Issued or Partially Used → Exchanged**: its open coupons are exchanged for a new Ticket in a Booking Change.
- **Issued or Partially Used → Refunded**: its open coupons are refunded.
- **Issued or Partially Used → Expired**: validity ends with coupons still open.

Used, Voided, Exchanged, Refunded, and Expired are terminal.

## Operations

- issue
- void
- exchange
- revalidate
- refund

## Integrity rules

1. A Ticket is issued only for confirmed Segments on which the Traveler has a [Traveler Assignment](../booking/traveler-assignment.md), at a priced fare, with payment authorized or another accepted form of payment. Each Traveler, including an infant without a seat, has a Ticket of their own.
2. A Ticket holds at most four flight coupons. A journey with more Segments is issued as conjunction tickets in one transaction, sharing one fare calculation; they are exchanged, refunded, and voided as a set.
3. A Ticket may be voided only until the end of its issue day at the issuing office (or the earlier sales-reporting cut-off) and only while no coupon has been used; a voided Ticket is not reported for settlement.
4. The validating carrier must have an interline ticketing agreement with every marketing carrier whose Segments are on the Ticket; otherwise the Ticket is refused and the journey is ticketed separately.
5. An exchange records the original Ticket and the coupons exchanged; only open coupons are exchanged, and their unused value is carried into the new Ticket as the [Booking Change](../booking/booking-change.md) prices it.
6. A refund returns the unused fare value (the fare paid minus the fare for the flown portion, recalculated by the carrier's rules), plus the taxes and fees not yet owed for unflown Segments, minus the cancellation penalty the fare conditions state. Taxes for unflown Segments are refunded even when the fare is non-refundable, unless the tax itself is non-refundable.
7. Unless the fare conditions say less, a wholly unused Ticket is valid for one year from its issue date and a partially used Ticket for one year from the date of first travel; after that its open coupons cannot be used, exchanged, or refunded.
