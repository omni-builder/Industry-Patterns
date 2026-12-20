---
type: use-case
title: "Firm and Convert Planned Order"
description: "A planner reviews the planning run's planned orders and exception messages, firms what must not move, and converts due planned orders into Manufacturing Orders."
tags: [manufacturing, canonical-model, use-case]
---

# Firm and Convert Planned Order

## Goal

Supply proposed by the planning run becomes committed production at the right quantity and date: what the planner has decided is protected from the next run, and orders whose start is due become Manufacturing Orders that the shop can release.

## Actors

Production planner ([Planner](../../../../industry-patterns/behavior/manufacturing.md#roles)) (primary); planning run (supplies proposals and exception messages); production supervisor (informed).

## Trigger

A planning run has finished, or a planned order's planned start enters the conversion horizon (default: within the part's firm planning time fence).

## Preconditions

The part has [Planning Parameters](../planned-order/planning-parameters.md) in the plant; the [Master Production Schedule](../planned-order/master-production-schedule.md) and demand are current; the planning run has netted demand against on-hand stock, open supply, and safety stock.

## Input

Planned orders with their [Supply Pegging](../planned-order/supply-pegging.md) to demand; exception messages (expedite, defer, cancel, release overdue); available capacity from the [Capacity Plan](../work-center/capacity-plan.md).

## Context

A planning run proposes supply; it does not commit it. Inside the planning time fence the run only suggests, because orders already in work would otherwise be moved by every run. Firming is the planner's commitment; conversion creates the Manufacturing Order that copies a released BOM and routing at release. Make-to-order demand is hard-pegged and must stay so through conversion.

## Flow

1. The planner reviews the planned orders and exception messages for the part, starting with release-overdue and expedite messages. *Rules:* [Planned Order](../planned-order/planned-order.md#integrity-rules) rules 3 and 6.
2. The planner checks the pegged demand for each order: which sales order lines, forecasts, or parent requirements it covers, and whether the planned date meets them. *Rules:* [Supply Pegging](../planned-order/supply-pegging.md#integrity-rules) rules 1 and 3.
3. The planner checks load on the routing's work centers for the planned period against the [Capacity Plan](../work-center/capacity-plan.md).
4. The planner adjusts quantity or date where needed and firms the order, so later runs do not change it ([Planned Order.reschedule](../planned-order/planned-order.md#operations), [Planned Order.firm](../planned-order/planned-order.md#operations)). *Rules:* [Planned Order](../planned-order/planned-order.md#integrity-rules) rules 1, 2 and 4.
5. When the planned start is due, the planner converts the order ([Planned Order.convert](../planned-order/planned-order.md#operations)), which creates the Manufacturing Order in Planned status with the planned quantity, dates, and pegging ([Manufacturing Order.create](../manufacturing-order/manufacturing-order.md#operations)). *Rules:* [Planned Order](../planned-order/planned-order.md#integrity-rules) rule 5; [Manufacturing Order](../manufacturing-order/manufacturing-order.md#integrity-rules) rule 7.
6. The planned order is consumed by the conversion and no longer appears in the next planning run; the new Manufacturing Order is open supply.

## Alternatives / Conditions

- 4a. Capacity is short in the planned period: the planner moves the order earlier (building ahead) or later and records the effect on the pegged demand; a later date that misses a customer date is reported to customer service.
- 4b. The quantity is outside the lot-sizing rule (for example a split for capacity): the planner records the reason; the next run does not merge the firmed orders.
- 5a. No released BOM or routing is effective on the planned start: conversion is refused; the planner asks engineering to release one or changes the date to an effective version.
- 5b. Purchased or subcontracted part: the planned order is converted into a purchase requisition instead of a Manufacturing Order; the flow ends here.
- 6a. A cancel message on a firmed order (demand dropped): the planner deletes it ([Planned Order.delete](../planned-order/planned-order.md#operations)) or keeps it as build-ahead with a reason.

## Outcome

Due supply is committed as Manufacturing Orders pegged to their demand; the remaining planned orders are firmed or left to planning.

## Output

Firmed planned orders; new Manufacturing Orders in Planned status; resolved exception messages.

## Postconditions

Every new Manufacturing Order traces to the planned order and the demand it was pegged to; make-to-order orders are hard-pegged to their sales order lines.

## Related Use Cases

[Release Manufacturing Order](release-manufacturing-order.md) follows.

## Invoked Entity Operations

[Planned Order.reschedule](../planned-order/planned-order.md#operations); [Planned Order.firm](../planned-order/planned-order.md#operations); [Planned Order.convert](../planned-order/planned-order.md#operations); [Planned Order.delete](../planned-order/planned-order.md#operations); [Manufacturing Order.create](../manufacturing-order/manufacturing-order.md#operations)
