---
type: entity
title: "Goods Receipt Line"
---

# Goods Receipt Line

Subject: [Fulfillment and Logistics](../README.md).

## Definition and detail

The quantity of one Product received on a [Goods Receipt](goods-receipt.md) against one [Purchase Order Line](../../request/order/purchase-order-line.md), split into accepted and rejected quantity, with where it was put and at what value.

Logical attributes: Line Identifier; Purchase Order Line; Product; Quantity Arrived; Quantity Accepted; Quantity Rejected; Unit; Quantity in Stock Unit; Accepted Location; Rejected Location; Lot or Serial; Rejection Reason; Unit Cost; Landed Cost Added; Quantity Invoiced; Quantity Returned.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/wholesale-distribution.md](../../../../industry-patterns/wholesale-distribution.md#goods-receipt-line) | Goods Receipt Line |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Goods Receipt](goods-receipt.md) | contains | Goods Receipt Line | 1:M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |
| Goods Receipt Line | receives | [Purchase Order Line](../../request/order/purchase-order-line.md) | M:1 | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |
| Goods Receipt Line | posts | [Inventory Transaction](../../resource/inventory-item/inventory-transaction.md) | 1:1..M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |
| Goods Receipt Line | creates | [Inventory Cost Layer](../../resource/inventory-item/inventory-cost-layer.md) | 1:0..1 | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |
| [Landed Cost](../../resource/inventory-item/landed-cost.md) | is allocated to | Goods Receipt Line | M:M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |
| [Supplier Return](../return/supplier-return.md) | refers to | Goods Receipt Line | M:M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |

## Integrity rules

1. Quantity accepted plus quantity rejected equals quantity arrived, in the receiving unit and in the stock unit.
2. The line's received quantity, added to earlier receipts of the purchase order line, stays within [Purchase Order Line](../../request/order/purchase-order-line.md) rule 2.
3. Quantity invoiced plus quantity returned never exceeds quantity accepted (plus rejected quantity the business has decided to keep and pay for).
