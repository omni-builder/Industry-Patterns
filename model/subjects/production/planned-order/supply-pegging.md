---
type: entity
title: "Supply Pegging"
---

# Supply Pegging

Subject: [Production](../README.md). ABE: [Planned Order](README.md).

## Definition and detail

The allocation of a quantity of one supply (on-hand stock, a [Planned Order](planned-order.md), a [Manufacturing Order](../manufacturing-order/manufacturing-order.md), a purchase order) to one demand (a customer order line, a forecast, a dependent requirement of a parent order, safety stock) that it is planned to satisfy. One demand may be covered by several supplies and one supply may serve several demands; pegging is what lets a planner see which customer orders a late supplier delivery affects.

Logical attributes: Pegging Identifier; Demand Reference; Supply Reference; Part; Pegged Quantity; Unit; Demand Date; Supply Date; Pegging Type (soft, from a planning run; hard, an order-specific commitment); Planning Run; Shortage Quantity.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#supply-pegging) | Supply Pegging |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Supply Pegging | pegs demand | [Manufacturing Requirement](../../scheduling/demand/demand.md) | M:1 | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| Supply Pegging | pegs supply | [Planned Order](planned-order.md) | M:1 | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| Supply Pegging | pegs supply | [Manufacturing Order](../manufacturing-order/manufacturing-order.md) | M:1 | [manufacturing](../../../../industry-patterns/manufacturing.md) |

## Integrity rules

1. The quantities pegged to one demand do not exceed the demand's quantity, and the quantities pegged from one supply do not exceed the supply's quantity.
2. Soft pegging is recalculated by every planning run. Hard pegging (make-to-order, or a planner's commitment) is kept by planning, and the supply may be consumed by another demand only after the planner re-pegs it.
3. When a supply's date moves later than a pegged demand's date, the demand shows the shortage quantity and the new expected date.
