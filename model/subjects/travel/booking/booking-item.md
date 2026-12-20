---
type: entity
title: "Booking Item"
---

# Booking Item

Subject: [Travel](../README.md). ABE: [Booking](README.md).

Specializes: [Order Line](../../request/order/order-line.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

One purchased travel component of a [Booking](booking.md), held by one Supplier: an air journey priced as one fare, a hotel stay, a car rental, a rail journey, a tour departure, or an ancillary sold on its own. It is the unit a Supplier confirms, cancels, and settles.

Logical attributes: Booking Item Identifier; Item Type; Supplier; Supplier Locator or Confirmation Number; Item Status; Quantity; Service Start; Service End; Description Snapshot; Unit Price; Total Price; Accepted Conditions Snapshot; Guarantee Type (none, card guarantee, deposit, prepaid, company or agency guarantee); Deposit Amount; Deposit Due Date; Cancellation Deadline; Cancellation Penalty; Hold Until (for an unguaranteed hold); Inventory Allotment.

Booking Items preserve the accepted service, price, conditions, tax, and participant snapshots even when current offers later change. An air Booking Item is priced through its [Fare Components](fare-component.md) and covers one or more [Segments](../traveler/segment.md); each Traveler's place on each Segment is a [Traveler Assignment](traveler-assignment.md).

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#booking-item) | Booking Item |
| IATA NDC and ONE Order | Order Item |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Booking](booking.md) | contains | Booking Item | 1:M | [travel](../../../../industry-patterns/travel.md) |
| Booking Item | receives | [Traveler Assignment](traveler-assignment.md) | 1:M | [travel](../../../../industry-patterns/travel.md) |
| Booking Item | receives | [Supplier Confirmation](../../../../industry-patterns/travel.md#concepts-applications-typically-add) | 1:M | [travel](../../../../industry-patterns/travel.md) |
| Booking Item | issues | [Travel Document](../travel-document/travel-document.md) | 1:M | [travel](../../../../industry-patterns/travel.md) |
| Booking Item | books | [Segment](../traveler/segment.md) | 1:M | [travel](../../../../industry-patterns/travel.md) |
| Booking Item | is priced by | [Fare Component](fare-component.md) | 1:M | [travel](../../../../industry-patterns/travel.md) |
| Booking Item | receives | [Cancellation](../../request/order/cancellation.md) | 1:M | [travel](../../../../industry-patterns/travel.md) |
| Booking Item | draws on | [Inventory Allotment](../scheduled-service/inventory-allotment.md) | M:0..1 | [travel](../../../../industry-patterns/travel.md) |

## Lifecycle

The Supplier's status for this item.

- **Requested → Confirmed**: the Supplier accepts and returns its locator or confirmation number.
- **Requested → Waitlisted → Confirmed**: inventory was not available; the Supplier later clears the waitlist.
- **Requested or Waitlisted → Rejected**: the Supplier declines or the waitlist lapses; the item is removed or replaced.
- **Confirmed → Cancelled**: cancelled by the customer, by the ticketing time limit, or by the Supplier.
- **Confirmed → Used**: the service is delivered (all coupons flown, the guest checked out, the vehicle returned).
- **Confirmed → No-Show**: the Traveler did not take up the service and did not cancel in time.

Rejected, Cancelled, Used, and No-Show are terminal.

## Operations

- request
- confirm
- waitlist
- reject
- cancel
- record-no-show
- mark-used

## Integrity rules

1. A Booking Item is Confirmed only with the Supplier's locator or confirmation number recorded.
2. A lodging or car Booking Item records its Cancellation Deadline in the Supplier's local time. Cancellation before the deadline carries no penalty; cancellation after it incurs the penalty the accepted rate conditions state (commonly the first night plus tax for lodging).
3. A guaranteed lodging item whose guest does not arrive is charged the no-show penalty (commonly the first night) and the remaining nights are cancelled, unless the guest has told the Supplier of a late arrival.
4. An unguaranteed hold is released by the Supplier at its Hold Until time (commonly 18:00 local time on the arrival day) without charge.
5. A deposit item whose deposit is not received by the Deposit Due Date may be cancelled by the Supplier; the item shows the deposit as overdue from that date.
6. A Booking Item drawn on an [Inventory Allotment](../scheduled-service/inventory-allotment.md) is accepted only for dates within the allotment's period and before its release date; after release, the item is requested from the Supplier's general inventory.
7. A Booking Item is cancelled or changed only as a whole or through a [Booking Change](booking-change.md) that states which Segments, nights, or units it affects; the original item stays on record.
