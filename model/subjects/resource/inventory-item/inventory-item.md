---
type: entity
title: "Inventory Item"
---

# Inventory Item

Subject: [Resources and Assets](../README.md).

Also known as: Inventory Item (E-Commerce), Van Stock (Equipment Service), Inventory Item (Manufacturing), Stock Item (Wholesale and Distribution).

## Definition and detail

A controlled stock of a product or part held at a location, distinguished where it matters by status, lot, serial, or owner.

Logical attributes: Inventory Item Identifier; Product or Part; Location; Lot; Serial; Inventory Status; Ownership; Quantity On Hand; Unit; Valuation Method; Inventory Value.

Inventory status says whether the stock may be used: **available** (unrestricted), **quality inspection** (received or produced, awaiting a decision), **on hold** (blocked by quality or by a hold on its lot), **rejected** (awaiting disposition), and, where the business distinguishes them, **in transit** or **customer-owned** (consignment). Reserved is not a status: the reserved quantity is the sum of open [Reservations](../../scheduling/reservation/reservation.md) against available stock, and quantity available to reserve is on-hand available stock less that sum. On-hand quantity is the net of the item's [Inventory Transactions](inventory-transaction.md).

### In industries

- **Inventory Item** (Manufacturing): Stock of a Part Revision at a Facility and location, by lot, serial, status, and ownership. Attributes: Inventory Item Identifier; Part Revision; Facility; Location; Lot; Serial; Inventory Status; Ownership; Quantity; Unit.
- **Van Stock** (Equipment Service): Parts carried in a technician's service vehicle: a provider-owned stock location in the technician's custody, replenished from a branch warehouse to a target level, from which parts used on visits are consumed. Attributes: Inventory Item Identifier; Part; Vehicle or Technician Location; Inventory Status; Quantity On Hand; Target Quantity; Reorder Point; Last Counted Date.
- **Stock Item** (Wholesale and Distribution): Stock of one Product at one warehouse (and storage location, lot, or serial where tracked), counted in the Product's stock unit and valued by its cost layers. Buyers and sales plan from its projected availability, which includes stock on order and requested and deducts stock reserved and committed. Attributes: Inventory Item Identifier; Product; Warehouse; Storage Location; Lot; Inventory Status; Quantity On Hand; Quantity Reserved; Quantity On Order; Quantity Requested; Projected Quantity; Valuation Method; Inventory Value; Replenishment Policy.
- **Inventory Item** (E-Commerce): Stock or capacity for a Product Variant at a fulfillment location. Checkout and allocation sell from its available-to-promise quantity: on hand − allocated to open orders − safety stock, plus confirmed inbound receipts within the promise horizon only for preorders and backorders; it is derived, never edited, and selling beyond it is a backorder, allowed only where the Offering allows backorders. Attributes: Inventory Item Identifier; SKU; Location reference; Inventory Status; Quantity On Hand; Quantity Reserved; Quantity Available to Promise; Safety Stock; Reorder Level; Updated At.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/e-commerce.md](../../../../industry-patterns/e-commerce.md#inventory-and-availability) | Inventory Item |
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#inventory-and-material-control) | Inventory Item |
| [industry-patterns/equipment-service.md](../../../../industry-patterns/equipment-service.md#parts) | Van Stock (Standard) |
| [industry-patterns/wholesale-distribution.md](../../../../industry-patterns/wholesale-distribution.md#warehouses-and-stock) | Stock Item |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Inventory Item | is held at | [Fulfillment Location](../../location/facility/facility.md) | M:1 | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| Inventory Item | stocks | [Product Variant](../../product/product/product-variant.md) | M:1 | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| [Inventory Reservation](../../scheduling/reservation/reservation.md) | reserves | Inventory Item | M:1 | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| [Production Output](../../production/production-run/production-output.md) | becomes | Inventory Item | M:1 | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| Stock Item | is held at | [Warehouse](../../location/facility/facility.md) | M:1 | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |
| Stock Item | is valued by | [Inventory Cost Layer](inventory-cost-layer.md) | 1:M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |
| [Replenishment Policy](replenishment-policy.md) | applies to | Stock Item | 1:1..M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |

## Lifecycle

Stock moves between inventory statuses only by a status-change transaction with a reason:

- **Quality Inspection → Available**: the inspection or lot release accepts it.
- **Quality Inspection or Available → On Hold**: quality blocks it, or its lot is put on hold.
- **On Hold → Available or Rejected**: the hold is resolved.
- **Rejected → (removed)**: the disposition is carried out by scrap, return to supplier, or rework.

## Operations

- receive
- transfer
- change-status
- adjust
- count

## Integrity rules

1. Quantity on hand is the sum of the item's posted Inventory Transactions; it is never typed directly. A count difference is posted as an adjustment transaction with a reason, and adjustments above the business's value threshold need approval.
2. On-hand quantity cannot go negative, at the transaction's date or at any later date: a transaction, including one dated in the past, that would make the balance negative at its own date or at the date of any later transaction is refused (where a business allows negative stock for backflushing, it must be cleared by a receipt or adjustment before the period closes).
3. Only stock in available status can be reserved, issued, shipped, or consumed.
4. Stock of a lot- or serial-controlled part is held per lot or serial; a transaction without the lot or serial is refused.
5. Stock in a location owned by another party (consignment, customer-owned) is not valued as the business's own inventory and is consumed only under the owner's terms.
6. Projected quantity is derived, never entered: on hand in available status + quantity on open purchase order lines and inbound transfers + quantity on open requisitions − quantity reserved − quantity committed to other open demand. Any stored copy of it must reconcile to these sources.
7. Inventory value is the value of the item's remaining [Inventory Cost Layers](inventory-cost-layer.md), and at period end the inventory value of all items equals the balance of the inventory [Ledger Accounts](../../accounting/ledger-account/ledger-account.md); a difference is investigated, not plugged.
