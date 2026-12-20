---
type: entity
title: "Electronic Miscellaneous Document"
---

# Electronic Miscellaneous Document

Subject: [Travel](../README.md). ABE: [Travel Document](README.md).

Specializes: [Travel Document](travel-document.md). Inherit its meaning; apply the refinements below in this context.

Also known as: EMD (IATA).

## Definition and detail

A carrier document that records payment for something other than the fare: an ancillary (a seat, a bag, lounge access), a fee or penalty (a change fee), or value held for later use (a residual from an exchange). An associated EMD is linked to a flight coupon of a [Ticket](ticket.md) and used when that coupon is flown; a standalone EMD stands on its own.

Logical attributes: EMD Number; EMD Type (associated, standalone); Reason for Issuance (air transportation, surface transportation, baggage, financial impact, airport services, merchandise, in-flight services, carrier-specific) and its sub-code; Validating Carrier; Traveler; Associated Ticket Coupon; Ancillary Service; Amount; Currency; Form of Payment; Refundable Indicator; Valid Through; EMD Status.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#electronic-miscellaneous-document) | Electronic Miscellaneous Document |
| IATA ticketing | EMD-A (associated); EMD-S (standalone); Reason for Issuance Code (RFIC) and Sub Code (RFISC) |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Electronic Miscellaneous Document | is associated with | [Ticket Coupon](ticket-coupon.md) | M:0..1 | [travel](../../../../industry-patterns/travel.md) |
| Electronic Miscellaneous Document | pays for | [Ancillary Service](../scheduled-service/ancillary-service.md) | M:0..1 | [travel](../../../../industry-patterns/travel.md) |
| Electronic Miscellaneous Document | is issued to | [Traveler](../traveler/traveler.md) | M:1 | [travel](../../../../industry-patterns/travel.md) |

## Lifecycle

- **Issued → Associated**: an associated EMD is linked to the flight coupon of the same Traveler's Ticket.
- **Issued or Associated → Used**: the ancillary is delivered (for an associated EMD, when its flight coupon is flown) or its value is applied to a new Ticket.
- **Issued or Associated → Exchanged, Refunded, Voided, or Expired**: as for a Ticket.

## Operations

- issue
- associate
- use
- exchange
- refund
- void

## Integrity rules

1. An associated EMD is used only once it is associated with an open flight coupon of a Ticket held by the same Traveler, and it is used when that coupon is flown.
2. When the flight coupon an EMD is associated with is refunded or exchanged involuntarily, the EMD is refunded or re-associated with the replacement coupon; it is not left orphaned.
3. An EMD holding residual value is redeemable only towards a new Ticket for the same Traveler, issued by the same validating carrier, before its Valid Through date, unless the carrier's conditions allow otherwise.
4. A non-refundable EMD (a paid seat on a fare that excludes refunds) is refunded only when the carrier fails to deliver the service.
