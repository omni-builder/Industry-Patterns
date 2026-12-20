---
type: entity
title: "Fulfillment Line"
---

# Fulfillment Line

Subject: [Fulfillment and Logistics](../README.md). ABE: [Fulfillment](README.md).

## Definition and detail

The quantity of an Order Line assigned to a Fulfillment Order.

Logical attributes: Fulfillment Line Identifier; Quantity Assigned; Quantity Picked; Quantity Fulfilled; Quantity Short; Short Reason; Fulfillment Line Status.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/e-commerce.md](../../../../industry-patterns/e-commerce.md#fulfillment-line) | Fulfillment Line |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Fulfillment Order](fulfillment-order.md) | contains | Fulfillment Line | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| Fulfillment Line | satisfies | [Order Line](../../request/order/order-line.md) | M:1 | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| [Shipment Item](shipment-item.md) | fulfills | Fulfillment Line | M:1 | [e-commerce](../../../../industry-patterns/e-commerce.md) |

## Integrity rules

1. The quantities assigned to all Fulfillment Lines of an Order Line never exceed its ordered quantity less cancelled quantity.
2. Fulfilled quantity equals the sum of the Shipment Item quantities (or pickup or digital delivery) for the line; a short quantity carries a reason and goes back to sourcing or cancellation.
