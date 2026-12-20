---
type: entity
title: "Planning Parameters"
---

# Planning Parameters

Subject: [Production](../README.md). ABE: [Planned Order](README.md).

## Definition and detail

The plant-specific policy by which a [Part](../bill-of-material/part.md) is planned and supplied: whether it is made or bought, for stock or for order, in what lot sizes, with what lead times and safety stock, and inside which time fences planning may change supply without a planner. One part has one set per plant; the part's definition itself is the same in every plant.

Logical attributes: Part; Plant; Procurement Type (make, buy, transfer from plant, subcontract); Planning Strategy (make-to-stock, make-to-order, assemble-to-order, engineer-to-order); Planning Method (material requirements planning, reorder point, no planning); Lot-Sizing Rule (lot-for-lot, fixed order quantity, period order quantity, minimum and maximum); Minimum Lot; Maximum Lot; Order Multiple; Safety Stock; Reorder Point; Fixed Lead Time; Variable Lead Time per Unit; Safety Lead Time; Planning Time Fence; Demand Time Fence; Default Issue Method; Planner; Effective From.

The planning strategy decides which demand drives supply. Make-to-stock replenishes against forecast and safety stock, and customer orders consume the forecast. Make-to-order creates supply only for a customer order line, pegged to it, and the stock it produces is not available to other orders. Assemble-to-order stocks subassemblies against forecast and assembles the end item only on order. Engineer-to-order designs the item for the order, so its BOM and routing do not exist before the order.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#planning-parameters) | Planning Parameters |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Planning Parameters | govern planning of | [Part](../bill-of-material/part.md) | M:1 | [manufacturing](../../../../industry-patterns/manufacturing.md) |

## Operations

- define
- change

## Integrity rules

1. A part has at most one set of Planning Parameters per plant in effect on any date.
2. A make or buy part planned by material requirements planning has a fixed lead time of at least one working day; a reorder-point part has a reorder point and a lot size.
3. Minimum lot is not greater than maximum lot, and both are multiples of the order multiple where one is set.
4. Under make-to-order, stock received for one customer order line is not netted against other demand.
5. A change of planning strategy is refused while open make-to-order supply exists for the part, until that supply is completed or re-pegged.
