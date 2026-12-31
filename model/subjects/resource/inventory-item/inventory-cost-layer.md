---
type: entity
title: "Inventory Cost Layer"
---

# Inventory Cost Layer

Subject: [Resources and Assets](../README.md).

## Definition and detail

A quantity of an [Inventory Item](inventory-item.md) received or revalued together at one unit cost, from which issues are costed under the item's valuation method. Under first-in first-out the oldest layer is consumed first; under moving average there is in effect one layer per item and location whose cost is re-averaged at each receipt; under standard cost stock is carried at the standard and the difference is a variance.

Logical attributes: Layer Identifier; Inventory Item; Location; Lot (where valued by lot); Source Transaction; Receipt Date; Original Quantity; Remaining Quantity; Unit Cost; Landed Cost Added; Currency; Valuation Method.

### In industries

- **Inventory Cost Layer** (Wholesale and Distribution): created by each goods receipt at the purchase price, raised by landed cost (freight, duty), consumed by shipments, transfers, and adjustments; the remaining layers value the stock on hand.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/wholesale-distribution.md](../../../../industry-patterns/wholesale-distribution.md#stock-valuation-and-accounting) | Inventory Cost Layer |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Inventory Item](inventory-item.md) | is valued by | Inventory Cost Layer | 1:M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |
| [Goods Receipt Line](../../fulfillment/fulfillment/goods-receipt-line.md) | creates | Inventory Cost Layer | 1:0..1 | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |
| [Inventory Transaction](inventory-transaction.md) | consumes | Inventory Cost Layer | M:M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |

## Lifecycle

**Open → Consumed** when its remaining quantity reaches zero. Terminal; it remains as the evidence of the cost of what was issued.

## Operations

- create
- consume
- revalue

## Integrity rules

1. The valuation method is set per Product (or per legal entity as the default) and is one of first-in first-out, moving average, or standard cost (last-in first-out only where the business's accounting rules permit it). It changes only when no stock of the Product is on hand, or with a revaluation of the stock on hand posted on the date of the change.
2. An issue is costed from layers by the valuation method: first-in first-out consumes the oldest remaining layers; moving average uses the current average; standard cost uses the standard in force on the posting date.
3. Remaining quantity of all layers of an item at a location equals its on-hand quantity, and their value equals its inventory value.
4. A transfer between locations moves layers at their cost; it creates no gain or loss.
5. A backdated receipt or issue recosts the later issues of the same item and location within open accounting periods only; a closed period's cost is never changed ([Inventory Transaction](inventory-transaction.md) rule 6).
