---
type: entity
title: "Fulfillment Order"
---

# Fulfillment Order

Subject: [Fulfillment and Logistics](../README.md). ABE: [Fulfillment](README.md).

## Definition and detail

Instructions to one fulfillment location or provider (a warehouse, a store, a drop-ship supplier, a digital delivery service) to satisfy one or more Order Lines. One order is split into several fulfillment orders when its lines are sourced from different locations or ship on different dates.

Logical attributes: Fulfillment Order Identifier; Fulfillment Type (ship, pickup, digital, drop-ship); Fulfillment Status; Source Location; Sourcing Reason; Ship-To or Pickup Location; Service Level; Promised Date; Released At; Completed At.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/e-commerce.md](../../../../industry-patterns/e-commerce.md#fulfillment-order) | Fulfillment Order |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Order](../../request/order/order.md) | releases | Fulfillment Order | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| Fulfillment Order | contains | [Fulfillment Line](fulfillment-line.md) | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| Fulfillment Order | is sourced from | [Fulfillment Location](../../location/facility/facility.md) | M:1 | [e-commerce](../../../../industry-patterns/e-commerce.md) |

## Lifecycle

- **Created → Released**: the order is released (payment authorized, fraud review passed) and the location accepts the work.
- **Released → Picking → Packed → Shipped**: the location picks and packs; each Shipment records what left. A fulfillment order may ship in several shipments.
- **Released → Ready for Pickup → Picked Up**: for store pickup.
- **Shipped or Picked Up → Completed**: every line is fulfilled or short-closed. Terminal.
- **Released or Picking → Rejected by Location**: the location cannot fill some lines (stock not found); those lines return to sourcing for another location or are backordered.
- **Created or Released → Cancelled**: all its lines are cancelled before picking ends. Terminal.

## Operations

- source
- release
- accept
- reject-line
- record-pick
- ready-for-pickup
- complete
- cancel

## Integrity rules

1. A Fulfillment Order is released only for an order that is not Held, whose Order Payments cover the lines being released, and whose lines have stock allocated at that location (or are drop-ship or digital).
2. Sourcing chooses the location by the merchant's sourcing rules (for example: ship complete from one location where possible, otherwise nearest location with stock, splitting at most into the configured number of shipments); the reason for a split is recorded.
3. Lines a location rejects are reallocated or backordered within the same business day, and the customer's promised date is recalculated and communicated if it moves.
4. Cancellation is accepted for a line only until it is packed; after that the customer is offered a return.
