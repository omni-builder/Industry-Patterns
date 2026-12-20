---
type: use-case
title: "Record Nonconformance and Disposition"
description: "Record a nonconformance found in inspection, production, receiving, or the field, contain the affected stock, decide and carry out a disposition through material review, and decide whether a Corrective Action is required."
tags: [manufacturing, canonical-model, use-case]
---

# Record Nonconformance and Disposition

## Goal

Nonconforming material never reaches a customer or the line by accident: every affected lot and unit is found and held, a qualified board decides what happens to each quantity, the decision is carried out and recorded, and recurring or serious problems lead to a Corrective Action.

## Actors

Quality engineer ([Quality Engineer](../../../../industry-patterns/behavior/manufacturing.md#roles)) (primary); inspector or operator (reports); material review board (quality and design engineering, and the customer where the contract requires); supplier quality (for purchased material).

## Trigger

An Inspection is decided Rejected; an operator reports a defect or an out-of-limit parameter; receiving finds a supplier defect; a customer complaint or field return confirms a defect.

## Preconditions

The affected part, lot, or serial numbers can be identified.

## Input

Defect description and code; affected part, lots, or serials and quantity; the Inspection and failed characteristics; where it was found.

## Context

Containment comes first and is broad: when a defect is found in one lot, the same defect may be in other lots made the same way, in work in process, at the customer, or in transit. Material review decides per quantity: scrap, rework to specification, repair, use as is, or return to supplier. Use as is and repair are concessions that accept a departure from the specification, so they need design authority and sometimes the customer's agreement. Not every nonconformance needs a Corrective Action, but the decision must be recorded.

## Flow

1. The quality engineer opens the nonconformance against the part, lots or serials, and the source Inspection or order ([Nonconformance.open](../quality-plan/nonconformance.md#operations)); the decided inspection is referenced ([Inspection.decide](../quality-plan/inspection.md#operations)). *Rules:* [Inspection](../quality-plan/inspection.md#integrity-rules) rules 1 and 2.
2. The affected stock is held in every location ([Material Lot.hold](../../resource/inventory-item/material-lot.md#operations), [Inventory Item.change-status](../../resource/inventory-item/inventory-item.md#operations)); the engineer searches [Product Genealogy](../../production/production-run/product-genealogy.md) for other lots made from the same inputs or on the same equipment, and records containment ([Nonconformance.contain](../quality-plan/nonconformance.md#operations)). *Rules:* [Nonconformance](../quality-plan/nonconformance.md#integrity-rules) rule 1; [Material Lot](../../resource/inventory-item/material-lot.md#integrity-rules) rule 4.
3. The material review board decides the disposition for each quantity ([Nonconformance.disposition](../quality-plan/nonconformance.md#operations)). *Rules:* [Nonconformance](../quality-plan/nonconformance.md#integrity-rules) rules 2 and 3.
4. The dispositions are carried out: scrap by scrap transaction, rework on a rework order with re-inspection, return to supplier with a supplier return, use as is by releasing the stock with the concession reference ([Scrap and Rework.record-scrap](../../production/production-run/scrap-and-rework.md#operations), [Scrap and Rework.start-rework](../../production/production-run/scrap-and-rework.md#operations), [Material Lot.release](../../resource/inventory-item/material-lot.md#operations)); each line is completed ([Nonconformance.complete-disposition](../quality-plan/nonconformance.md#operations)). *Rules:* [Nonconformance](../quality-plan/nonconformance.md#integrity-rules) rule 4; [Scrap and Rework](../../production/production-run/scrap-and-rework.md#integrity-rules) rules 3 and 4.
5. The engineer records whether a Corrective Action is required and, if so, opens it ([Corrective Action.open](../quality-plan/corrective-action.md#operations)). *Rules:* [Nonconformance](../quality-plan/nonconformance.md#integrity-rules) rule 5.
6. The nonconformance is closed ([Nonconformance.close](../quality-plan/nonconformance.md#operations)); the Corrective Action continues on its own lifecycle through root cause, actions, and effectiveness check ([Corrective Action.record-root-cause](../quality-plan/corrective-action.md#operations), [Corrective Action.implement-actions](../quality-plan/corrective-action.md#operations), [Corrective Action.verify-effectiveness](../quality-plan/corrective-action.md#operations), [Corrective Action.close](../quality-plan/corrective-action.md#operations)). *Rules:* [Corrective Action](../quality-plan/corrective-action.md#integrity-rules) rules 1, 2 and 3.

## Alternatives / Conditions

- 2a. Affected product has shipped: the customer is notified under the contract, and a field action or return is started for the affected serials or lots.
- 2b. Investigation shows the reported material conforms: the nonconformance is cancelled with the evidence ([Nonconformance.cancel](../quality-plan/nonconformance.md#operations)) and the stock is released.
- 3a. Use as is or repair on a customer-controlled characteristic: the disposition waits for the customer's written concession; the stock stays on hold meanwhile.
- 4a. Reworked material fails re-inspection: the remaining quantity returns to the board for a new disposition.
- 5a. The same defect has recurred within the business's recurrence window, or the defect is critical or safety-related: a Corrective Action is required, not optional.
- 6a. The Corrective Action needs a product or process change: it raises an Engineering Change Request ([Implement Engineering Change](../../production/use-cases/implement-engineering-change.md)).

## Outcome

All affected material is contained and dispositioned; the corrective-action decision is recorded.

## Output

Closed Nonconformance with disposition lines; scrap, rework, return, or release transactions; concession references; Corrective Action where required.

## Postconditions

Every affected lot and serial carries its quality status and the nonconformance reference; the defect counts in supplier and process quality measures.

## Related Use Cases

[Report Operation Completion](../../production/use-cases/report-operation-completion.md) can raise it; [Implement Engineering Change](../../production/use-cases/implement-engineering-change.md) can follow it.

## Invoked Entity Operations

[Nonconformance.open](../quality-plan/nonconformance.md#operations); [Inspection.decide](../quality-plan/inspection.md#operations); [Material Lot.hold](../../resource/inventory-item/material-lot.md#operations); [Inventory Item.change-status](../../resource/inventory-item/inventory-item.md#operations); [Nonconformance.contain](../quality-plan/nonconformance.md#operations); [Nonconformance.disposition](../quality-plan/nonconformance.md#operations); [Scrap and Rework.record-scrap](../../production/production-run/scrap-and-rework.md#operations); [Scrap and Rework.start-rework](../../production/production-run/scrap-and-rework.md#operations); [Material Lot.release](../../resource/inventory-item/material-lot.md#operations); [Nonconformance.complete-disposition](../quality-plan/nonconformance.md#operations); [Nonconformance.close](../quality-plan/nonconformance.md#operations); [Nonconformance.cancel](../quality-plan/nonconformance.md#operations); [Corrective Action.open](../quality-plan/corrective-action.md#operations); [Corrective Action.record-root-cause](../quality-plan/corrective-action.md#operations); [Corrective Action.implement-actions](../quality-plan/corrective-action.md#operations); [Corrective Action.verify-effectiveness](../quality-plan/corrective-action.md#operations); [Corrective Action.close](../quality-plan/corrective-action.md#operations)
