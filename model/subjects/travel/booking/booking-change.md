---
type: entity
title: "Booking Change"
---

# Booking Change

Subject: [Travel](../README.md). ABE: [Booking](README.md).

## Definition and detail

An applied, priced modification of a confirmed [Booking](booking.md): what changed (Travelers, dates, Segments, class, room, vehicle, ancillaries), what it cost or returned, and which documents were reissued. It is the result of a voluntary [Change Request](../../request/order/change-request.md) or of an involuntary change the Supplier made, a schedule change or a [Reaccommodation](../disruption/reaccommodation.md); the request records what was asked and decided, the Booking Change records what was done to the Booking.

Logical attributes: Booking Change Identifier; Booking; Change Origin (voluntary, involuntary); Change Type; Change Status; Priced At; Price Valid Until; Applied At; Prior Version; Resulting Version; Affected Items; Fare Difference; Tax Difference; Change Fee; Residual Value; Residual Treatment (refund, credit or EMD, forfeit); Additional Collection; Refund Amount; Documents Reissued.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#booking-change) | Booking Change |
| IATA ticketing practice | Voluntary reissue; Involuntary reissue; Revalidation |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Change Request](../../request/order/change-request.md) | produces | Booking Change | 1:0..1 | [travel](../../../../industry-patterns/travel.md) |
| [Reaccommodation](../disruption/reaccommodation.md) | produces | Booking Change | 1:0..1 | [travel](../../../../industry-patterns/travel.md) |
| Booking Change | amends | [Booking](booking.md) | M:1 | [travel](../../../../industry-patterns/travel.md) |
| Booking Change | may produce | [Refund](../../finance/payment/refund.md) | 1:M | [travel](../../../../industry-patterns/travel.md) |
| Booking Change | reissues | [Ticket](../travel-document/ticket.md) | 1:M | [travel](../../../../industry-patterns/travel.md) |

## Lifecycle

- **Priced → Accepted**: the customer (voluntary) or the Traveler or servicing agent (involuntary) accepts the new itinerary and its price.
- **Priced → Expired**: the price passes its Price Valid Until time; a new pricing is needed.
- **Priced → Declined**: the customer declines; the Booking is unchanged.
- **Accepted → Applied**: Segments are sold and cancelled, the additional collection is paid, documents are reissued or revalidated, and the Booking moves to its resulting version.
- **Accepted → Failed**: inventory or payment fails while applying; nothing is changed and the Booking keeps its prior version.

Applied, Declined, Expired, and Failed are terminal.

## Operations

- price
- accept
- apply
- decline

## Integrity rules

1. A voluntary change of a ticketed air Booking is priced from the unused value of the old ticket: the fare difference is the new fare minus the unused [Fare Component](fare-component.md) value. When it is positive the customer pays the fare difference, the tax difference, and the change fee the old fare's conditions state. When it is negative the residual value is refunded, kept as credit (usually on an [EMD](../travel-document/electronic-miscellaneous-document.md)), or forfeited, as the old fare's conditions say; a residual never reduces the change fee unless the conditions say so.
2. An involuntary change (a Supplier schedule change, cancellation, misconnection, or Reaccommodation) carries no change fee and no fare difference for the replacement offered; tickets are revalidated when only flight details change and reissued involuntarily when the routing or carrier changes.
3. A Booking Change is applied only while its price is valid; after Price Valid Until it is repriced.
4. A Booking Change is applied whole: the Segments sold and cancelled, the tickets and EMDs reissued, and the payment collected all succeed together, or nothing is applied. Married Segments are changed together.
5. Applying a Booking Change never overwrites the Booking: the prior version and its documents stay on record and the change references both.
6. A voluntary change outside the fare's permitted change window (for example after departure of the first Segment on a fare that allows changes only before departure) is refused unless the customer accepts repricing as a new purchase with refund of any refundable residual.
