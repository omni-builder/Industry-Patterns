---
type: entity
title: "Offer Item"
---

# Offer Item

Subject: [Travel](../README.md). ABE: [Booking](README.md).

Specializes: [Quote Line](../../request/quote/quote-line.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

One priced travel service, package component, or ancillary within a [Travel Offer](../../request/quote/quote.md), proposed for stated Travelers or occupancy, valid until the offer expires.

Logical attributes: Offer Item Identifier; Item Type; Travelers or Occupancy; Quantity; Unit Price; Total Price; Service Instance; Ancillary Service; Fare or Rate; Conditions Summary; Combinability (accepted only with stated other items, or alone).

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#offer-item) | Offer Item |
| IATA NDC | Offer Item |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Travel Offer](../../request/quote/quote.md) | contains | Offer Item | 1:M | [travel](../../../../industry-patterns/travel.md) |
| Offer Item | proposes | [Service Instance](../scheduled-service/scheduled-service.md) | M:0..1 | [travel](../../../../industry-patterns/travel.md) |
| Offer Item | proposes | [Ancillary Service](../scheduled-service/ancillary-service.md) | M:0..1 | [travel](../../../../industry-patterns/travel.md) |
| [Fare or Rate](../../product/offering/price.md) | prices | Offer Item | 1:M | [travel](../../../../industry-patterns/travel.md) |
| Offer Item | contains | [Price Component](../../product/offering/price-component.md) | 1:M | [travel](../../../../industry-patterns/travel.md) |

## Integrity rules

1. An Offer Item's price holds only until its Travel Offer expires; accepting it afterwards requires a new offer.
2. An Offer Item is accepted only with the other items its Combinability names (a return flight priced as one fare is accepted with its outbound); an item marked as sold alone may be accepted by itself.
3. An Offer Item proposes either a Service Instance or an Ancillary Service, never neither.
