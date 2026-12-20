---
type: entity
title: "Master Production Schedule"
---

# Master Production Schedule

Subject: [Production](../README.md). ABE: [Planned Order](README.md).

## Definition and detail

The anticipated build plan of end items (or of planning items for assemble-to-order families) by period at a plant: what the business intends to produce, after balancing forecast and customer orders against capacity. It is the independent demand that material requirements planning explodes, and the source of the available-to-promise quantity that sales may commit.

Logical attributes: Schedule Identifier; Part or Planning Item; Plant; Period; Forecast; Customer Orders; Scheduled Quantity; Projected Available Balance; Available to Promise; Time Fence Zone (frozen, firm, open); Version; Status; Master Scheduler.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#master-production-schedule) | Master Production Schedule |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Master Production Schedule | drives | [Planned Order](planned-order.md) | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |

## Lifecycle

- **Draft → Approved**: the master scheduler approves the version after rough-cut capacity check; planning uses it.
- **Approved → Superseded**: the next approved version replaces it. Terminal.

## Operations

- plan
- approve
- change-quantity
- promise

## Integrity rules

1. Available to promise for a period is the scheduled quantity of that period (plus on-hand stock in the first period) less the customer orders due before the next period with scheduled quantity. A customer order promise above the cumulative available to promise is refused or referred to the master scheduler.
2. Inside the frozen zone (default: the part's cumulative manufacturing lead time) a quantity or date change requires the master scheduler's approval and records the reason; inside the firm zone it may be changed by the scheduler; beyond it planning may change it.
3. Projected available balance for a period is the previous balance plus scheduled quantity less the greater of forecast and customer orders (before the demand time fence, customer orders only).
4. Scheduled quantities follow the item's lot-sizing rule.
