---
type: entity
title: "Inventory Allotment"
---

# Inventory Allotment

Subject: [Travel](../README.md). ABE: [Scheduled Service](README.md).

Specializes: [Reservation](../../scheduling/reservation/reservation.md). Inherit its meaning; apply the refinements below in this context.

Also known as: Allotment; Room Block; Group Block; Seat Block.

## Definition and detail

A quantity of a Supplier's capacity (rooms of a type, seats on a flight, cabins on a sailing) committed to a Distributor, tour operator, or group for a period at agreed rates, which the holder sells against until a release date; units unsold by then return to the Supplier's general inventory.

Logical attributes: Allotment Identifier; Supplier; Holder; Service or Service Instances; Unit Type; Period; Committed Quantity; Sold Quantity; Release Period (days before arrival or departure); Release Date; Contracted Rate; Commitment Type (free-sale allotment, guaranteed block); Attrition Threshold; Status.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#inventory-allotment) | Inventory Allotment |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Inventory Allotment | reserves | [Service Instance](scheduled-service.md) | M:M | [travel](../../../../industry-patterns/travel.md) |
| [Booking Item](../booking/booking-item.md) | draws on | Inventory Allotment | M:0..1 | [travel](../../../../industry-patterns/travel.md) |

## Lifecycle

- **Contracted → Active**: the period opens for sale.
- **Active → Partially Released**: units for dates inside the release period return to the Supplier as each date passes its release date.
- **Active or Partially Released → Released**: every date in the period has passed its release date; nothing more can be sold against it.
- **Contracted or Active → Cancelled**: the Supplier and holder end the allotment early under its terms.

## Operations

- contract
- draw
- release
- return-units

## Integrity rules

1. Units drawn for a date never exceed the Committed Quantity minus units already sold for that date.
2. After a date's release date the holder cannot draw on it; the request goes to the Supplier as an ordinary booking at the Supplier's current availability and rate.
3. At the release date, unsold units for that date return to the Supplier's inventory without any action by the holder.
4. For a guaranteed block, the holder pays for units below the Attrition Threshold (for example, pays for unsold rooms when fewer than 80% of the block is used), as the contract states; a free-sale allotment carries no such charge.
5. A Booking Item drawn on the allotment is priced at the Contracted Rate unless the contract allows a lower public rate.
