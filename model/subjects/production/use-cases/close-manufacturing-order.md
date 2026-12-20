---
type: use-case
title: "Close Manufacturing Order"
description: "Complete a Manufacturing Order, clear its open material and time, settle its production variances against standard cost, and close it."
tags: [manufacturing, canonical-model, use-case]
---

# Close Manufacturing Order

## Goal

The order's cost is final and explained: work in process is zero, the output is valued at standard, and every difference between actual and standard cost is settled as a named variance in the right period.

## Actors

Production supervisor ([Production Supervisor](../../../../industry-patterns/behavior/manufacturing.md#roles)) (primary, completes the order); cost accountant (settles and explains variances).

## Trigger

The order's last operation is confirmed and its output received; or the supervisor decides to complete it short.

## Preconditions

The Manufacturing Order is Released and has output received or a reason to complete short; the part has a released [Standard Cost](../standard-cost/standard-cost.md).

## Input

Manufacturing Order with its Material Requirements, Work Order Operations, Operation Executions, Production Output, and scrap; the part's Standard Cost.

## Context

Cost settles only on completed orders, because work in process on an open order is not yet a variance. Variances are split into categories (material price and usage, labor and machine efficiency, rate, lot size, scrap, mix) because each points at a different owner. An order left open forever hides cost; an order closed with unposted time or backflush errors misstates it.

## Flow

1. The supervisor completes the order ([Manufacturing Order.complete](../manufacturing-order/manufacturing-order.md#operations)); open reservations are released and remaining material is returned ([Material Requirement.return-unused](../manufacturing-order/material-requirement.md#operations), [Material Requirement.close](../manufacturing-order/material-requirement.md#operations)). *Rules:* [Manufacturing Order](../manufacturing-order/manufacturing-order.md#integrity-rules) rules 3 and 4; [Material Requirement](../manufacturing-order/material-requirement.md#integrity-rules) rule 6.
2. The close check confirms there is no unposted labor or machine time, no unprocessed backflush error, and no open Inspection on the output. *Rules:* [Manufacturing Order](../manufacturing-order/manufacturing-order.md#integrity-rules) rule 6.
3. The cost accountant settles the order ([Production Variance.settle](../standard-cost/production-variance.md#operations)): actual cost charged is compared with the standard cost of the good output and split into variance categories. *Rules:* [Production Variance](../standard-cost/production-variance.md#integrity-rules) rules 1 and 2.
4. Variances above the threshold are explained by their owner ([Production Variance.explain](../standard-cost/production-variance.md#operations)). *Rules:* [Production Variance](../standard-cost/production-variance.md#integrity-rules) rule 3.
5. The order is closed ([Manufacturing Order.close](../manufacturing-order/manufacturing-order.md#operations)); no further transactions can be posted to it.

## Alternatives / Conditions

- 1a. Completed short: the reason is recorded; the remaining quantity is no longer supply, and the next planning run replans the pegged demand.
- 1b. Over-completion beyond tolerance: completion is refused until the supervisor approves the extra quantity or it is reported as a separate receipt.
- 2a. Open backflush errors or unposted time: the order stays Completed and is listed for the materials handler or timekeeper; close is retried.
- 3a. A correction found after settlement: it is a new settlement in the current period, not a change to the settled one. *Rules:* [Production Variance](../standard-cost/production-variance.md#integrity-rules) rule 4.
- 3b. No material issued and no operation reported: the order is cancelled instead ([Manufacturing Order.cancel](../manufacturing-order/manufacturing-order.md#operations)).

## Outcome

The order is Closed with zero work in process and its variances settled and explained.

## Output

Closed Manufacturing Order; Production Variance records by category; returned material transactions.

## Postconditions

The order's actual cost, output, scrap, and variances are available for product costing and for the next standard cost roll-up.

## Related Use Cases

[Report Operation Completion](report-operation-completion.md) precedes it.

## Invoked Entity Operations

[Manufacturing Order.complete](../manufacturing-order/manufacturing-order.md#operations); [Material Requirement.return-unused](../manufacturing-order/material-requirement.md#operations); [Material Requirement.close](../manufacturing-order/material-requirement.md#operations); [Production Variance.settle](../standard-cost/production-variance.md#operations); [Production Variance.explain](../standard-cost/production-variance.md#operations); [Manufacturing Order.close](../manufacturing-order/manufacturing-order.md#operations); [Manufacturing Order.cancel](../manufacturing-order/manufacturing-order.md#operations)
