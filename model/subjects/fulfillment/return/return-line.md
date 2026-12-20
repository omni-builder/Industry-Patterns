---
type: entity
title: "Return Line"
---

# Return Line

Subject: [Fulfillment and Logistics](../README.md). ABE: [Return](README.md).

## Definition and detail

A quantity from an Order Line included in a Return.

Logical attributes: Return Line Identifier; Requested Quantity; Authorized Quantity; Received Quantity; Accepted Quantity; Return Reason; Condition Grade; Disposition; Refund Amount; Deductions.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/e-commerce.md](../../../../industry-patterns/e-commerce.md#return-line) | Return Line |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Return](sales-return.md) | contains | Return Line | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| Return Line | refers to | [Order Line](../../request/order/order-line.md) | M:1 | [e-commerce](../../../../industry-patterns/e-commerce.md) |

## Integrity rules

1. Authorized quantity never exceeds the Order Line's delivered quantity less quantity on other open or accepted returns.
2. Accepted quantity never exceeds received quantity; received items that fail inspection (wrong item, damage caused by the customer) are refused with a reason and sent back or credited partly as the policy states.
3. The disposition (restock as new, restock as open box, refurbish, return to vendor, scrap) is decided per line from the condition grade; only restocked quantity returns to available inventory.
