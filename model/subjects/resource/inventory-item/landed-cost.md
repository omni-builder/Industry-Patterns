---
type: entity
title: "Landed Cost"
---

# Landed Cost

Subject: [Resources and Assets](../README.md).

## Definition and detail

A cost of bringing purchased goods to the business's location, other than their price (freight, insurance, customs duty, brokerage, handling), allocated to the [Goods Receipt Lines](../../fulfillment/fulfillment/goods-receipt-line.md) it concerns so that the goods are carried at what they actually cost.

Logical attributes: Landed Cost Identifier; Cost Type; Amount; Currency; Source (supplier invoice, freight invoice, estimate); Goods Receipts covered; Allocation Basis (value, quantity, weight, volume); Allocations (Goods Receipt Line; Amount); Status.

### In industries

- **Landed Cost** (Wholesale and Distribution): import duty and inbound freight are commonly estimated at receipt and replaced by the actual amounts when the freight forwarder's and customs invoices arrive.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/wholesale-distribution.md](../../../../industry-patterns/wholesale-distribution.md#stock-valuation-and-accounting) | Landed Cost |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Landed Cost | is allocated to | [Goods Receipt Line](../../fulfillment/fulfillment/goods-receipt-line.md) | M:M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |

## Lifecycle

- **Estimated → Allocated**: an estimate is allocated at receipt; **Allocated → Actualized** when the actual cost is invoiced and the difference allocated in the same way. Terminal.

## Operations

- record
- allocate
- actualize

## Integrity rules

1. The allocations of a landed cost add up exactly to its amount, by the stated basis.
2. The part allocated to stock still on hand raises the value of that stock's cost layers; the part allocated to stock already issued is recognized as cost of the goods sold or transferred.
3. An estimate replaced by the actual cost is reversed by the same allocation, so no estimate remains in stock value once the actual is known.
