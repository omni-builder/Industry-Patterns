---
type: entity
title: "Ancillary Service"
---

# Ancillary Service

Subject: [Travel](../README.md). ABE: [Scheduled Service](README.md).

## Definition and detail

An optional or separately priced service associated with a travel component.

Logical attributes: Ancillary Identifier; Ancillary Type; Description; Status; Quantity; Price; Fulfillment Method.

Examples: baggage, seat, meal, lounge, transfer, insurance, equipment, early check-in, or activity add-on.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#ancillary-service) | Ancillary Service |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Offer Item](../booking/offer-item.md) | proposes | Ancillary Service | M:0..1 | [travel](../../../../industry-patterns/travel.md) |
| [Electronic Miscellaneous Document](../travel-document/electronic-miscellaneous-document.md) | pays for | Ancillary Service | M:0..1 | [travel](../../../../industry-patterns/travel.md) |

## Integrity rules

1. A paid ancillary on air travel is delivered only against an issued [EMD](../travel-document/electronic-miscellaneous-document.md) (or a fare that includes it); an ancillary booked but unpaid is released at the ticketing time limit.
2. An ancillary depends on the Segment or stay it belongs to: when that Segment is cancelled or changed, the ancillary is cancelled, moved, or refunded with it.
