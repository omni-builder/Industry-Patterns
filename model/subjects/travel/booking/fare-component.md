---
type: entity
title: "Fare Component"
---

# Fare Component

Subject: [Travel](../README.md). ABE: [Booking](README.md).

## Definition and detail

A priced portion of a journey between two fare break points, carried by one carrier or a combination permitted by the fare, with one fare basis and the fare rules that govern it. A ticketed journey is the sum of its Fare Components plus taxes, fees, and carrier charges; changes, refunds, and residual value are calculated component by component.

Logical attributes: Fare Component Identifier; Booking Item; Origin; Destination; Governing Carrier; Fare Basis Code; Booking Classes Permitted; Passenger Type; Fare Type (published, negotiated or private, net); Fare Amount; Fare Currency; Ticketing Deadline; Advance Purchase Requirement; Minimum Stay; Maximum Stay; Change Conditions; Refund Conditions; No-Show Fee; Rule References.

The conditions are [Fare Rules](../../product/offering/offering-condition.md); a Fare Component keeps the conditions in force when it was priced. Practitioners name them by the fare rule categories carriers file (eligibility, day and time, seasonality, advance purchase, minimum stay, maximum stay, penalties, voluntary changes, voluntary refunds).

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#fare-component) | Fare Component |
| IATA fare construction | Fare Component; Fare Basis; Fare Calculation |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Booking Item](booking-item.md) | is priced by | Fare Component | 1:M | [travel](../../../../industry-patterns/travel.md) |
| Fare Component | covers | [Segment](../traveler/segment.md) | 1:M | [travel](../../../../industry-patterns/travel.md) |
| Fare Component | is governed by | [Fare Rule or Rate Rule](../../product/offering/offering-condition.md) | M:M | [travel](../../../../industry-patterns/travel.md) |

## Operations

- price
- revalidate
- calculate-residual-value

## Integrity rules

1. Every air Segment of a priced Booking Item belongs to exactly one Fare Component, and the Traveler's booking class on that Segment is one the fare basis permits.
2. A fare with an advance-purchase condition is used only if the ticket is issued at least the stated number of days before departure of the component's first Segment; otherwise the component is repriced.
3. Minimum- and maximum-stay conditions are checked against the dates of the outbound and return Segments; an itinerary that breaks them cannot use the fare.
4. When a ticket combines Fare Components with different conditions, a voluntary change or refund of the ticket applies the most restrictive condition and the highest penalty of the components changed, unless the fare's combination rule says otherwise.
5. Residual value of an unused Fare Component is its fare amount minus the value of any flown portion, priced by the carrier's rules; it is never computed from the current fare.
6. A priced Fare Component is not edited. A reprice, exchange, or reissue creates new Fare Components and keeps the old ones with the document they were issued on.
