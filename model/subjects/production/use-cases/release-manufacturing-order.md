---
type: use-case
title: "Release Manufacturing Order"
description: "Check material, capacity, tooling, and documentation for a planned Manufacturing Order, then release it so the shop can start and material can be issued."
tags: [manufacturing, canonical-model, use-case]
---

# Release Manufacturing Order

## Goal

The order reaches the shop floor with everything it needs: the effective BOM and routing are copied onto it, its components are available or reserved, its work centers have the capacity, and the shop paperwork or electronic work instructions are current.

## Actors

Production planner or scheduler ([Planner](../../../../industry-patterns/behavior/manufacturing.md#roles)) (primary); production supervisor; materials handler (stages material).

## Trigger

The order's release date arrives, or the scheduler pulls it forward in the dispatch list.

## Preconditions

A Manufacturing Order exists in Planned status, created from a planned order or entered directly ([Firm and Convert Planned Order](firm-and-convert-planned-order.md)).

## Input

Manufacturing Order; effective [Bill of Material](../bill-of-material/bill-of-material.md) and [Routing](../routing/routing.md) versions; on-hand and reserved stock; work center load; the [Quality Plan](../../quality/quality-plan/quality-plan.md) for the part.

## Context

Release is the point of commitment. The BOM and routing copied at release are what the order is built and costed to, so later engineering changes do not silently change orders in work. A release check that ignores material shortages fills the shop with orders that cannot be finished; one that requires every component in stock delays orders whose late components are needed only at later operations.

## Flow

1. The planner selects the order for release; the order explodes the BOM and routing version effective on its planned start ([Bill of Material.explode](../bill-of-material/bill-of-material.md#operations)). *Rules:* [Bill of Material](../bill-of-material/bill-of-material.md#integrity-rules) rule 6; [Manufacturing Order](../manufacturing-order/manufacturing-order.md#integrity-rules) rule 1.
2. The release check confirms the Part Revision is released, quantity is greater than zero, and the BOM, routing, and Quality Plan are released and effective.
3. The check confirms component availability: each Material Requirement's quantity is available or covered by supply that arrives before its operation starts, and lot- or serial-controlled components are available in Released lots. *Rules:* [Material Requirement](../manufacturing-order/material-requirement.md#integrity-rules) rule 3; [Material Lot](../../resource/inventory-item/material-lot.md#integrity-rules) rule 2.
4. The check confirms that the routing's work centers have capacity for the scheduled operations and that required tools are available.
5. The planner releases the order ([Manufacturing Order.release](../manufacturing-order/manufacturing-order.md#operations)); its Material Requirements and Work Order Operations are created from the exploded BOM and routing, and available stock is reserved ([Material Requirement.reserve](../manufacturing-order/material-requirement.md#operations)). *Rules:* [Manufacturing Order](../manufacturing-order/manufacturing-order.md#integrity-rules) rule 2.
6. The order's shop documents or work instructions, the pick list, and in-process inspections for inspection-point operations ([Inspection.create](../../quality/quality-plan/inspection.md#operations)) are produced; the first operation appears in its work center's dispatch list.

## Alternatives / Conditions

- 1a. No version is effective on the planned start (an Engineering Change Order's effectivity falls inside the order's window): the planner moves the start or uses the version the change's disposition names.
- 3a. A component is short with no supply in time: the order is released only if the shortage is needed at a later operation and the planner accepts it; otherwise it stays Planned and a shortage message goes to purchasing.
- 3b. Only a substitute is available: the planner releases with the approved alternate ([Material Requirement.substitute](../manufacturing-order/material-requirement.md#operations)). *Rules:* [Material Requirement](../manufacturing-order/material-requirement.md#integrity-rules) rule 5.
- 4a. A work center is overloaded: the scheduler resequences or moves an operation to an alternate work center the routing allows, or releases with the queue recorded.
- 5a. Quality, engineering, or a customer places a hold before the shop starts: the order is held with a reason ([Manufacturing Order.hold](../manufacturing-order/manufacturing-order.md#operations)) and released again by [Manufacturing Order.remove-hold](../manufacturing-order/manufacturing-order.md#operations). *Rules:* [Manufacturing Order](../manufacturing-order/manufacturing-order.md#integrity-rules) rule 5.

## Outcome

The order is Released with its own copy of the BOM and routing, reserved material, and inspections ready.

## Output

Released Manufacturing Order; Material Requirements with reservations; Work Order Operations in the dispatch list; pick list; in-process Inspections.

## Postconditions

Later engineering changes do not change this order unless an Engineering Change Order's work-in-process disposition says so.

## Related Use Cases

[Firm and Convert Planned Order](firm-and-convert-planned-order.md) precedes it; [Issue Material](issue-material.md) and [Report Operation Completion](report-operation-completion.md) follow.

## Invoked Entity Operations

[Bill of Material.explode](../bill-of-material/bill-of-material.md#operations); [Manufacturing Order.release](../manufacturing-order/manufacturing-order.md#operations); [Material Requirement.reserve](../manufacturing-order/material-requirement.md#operations); [Material Requirement.substitute](../manufacturing-order/material-requirement.md#operations); [Inspection.create](../../quality/quality-plan/inspection.md#operations); [Manufacturing Order.hold](../manufacturing-order/manufacturing-order.md#operations); [Manufacturing Order.remove-hold](../manufacturing-order/manufacturing-order.md#operations)
