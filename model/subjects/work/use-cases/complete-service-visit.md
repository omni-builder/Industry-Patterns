---
type: use-case
title: "Complete Service Visit"
description: "A technician on site diagnoses and repairs or maintains the equipment, records parts, time, codes, checklist answers, and readings, captures the customer's acceptance, and completes the visit and the work order, offline if needed."
tags: [equipment-service, canonical-model, use-case]
---

# Complete Service Visit

## Goal

The work done on site is recorded completely and truthfully, at the times it happened: what was wrong, what caused it, what was done, which parts went in and which came out, how long it took, and that the customer accepted it, so that billing, warranty claims, first-time-fix, and equipment history are right.

## Actors

Technician ([Technician](../../../../industry-patterns/behavior/equipment-service.md#actors-and-roles)) (primary); Customer Contact (accepts); Inspector (for regulated inspections); service manager (reviews refusals).

## Trigger

The technician has started the visit on site.

## Preconditions

The Service Work Order is In Progress with an active Assignment for the technician; the Service Visit is In Progress.

## Input

Diagnosis; symptom, cause, and remedy codes; parts used and removed with serial numbers; work and travel time; checklist answers and measurements; meter reading; photos; customer signature and printed name.

## Context

Technicians often work without a connection (basements, plant rooms, rural sites), so the record must be captured on the device and sent later with the times it happened, not the time it reached the office. Parts used come from van stock and must reduce it. Manufacturers want certain failed parts returned for warranty analysis. Codes make the work analyzable: without symptom, cause, and remedy, first-time-fix and repeat failures cannot be measured.

## Flow

1. The technician confirms the equipment's serial number and records the meter reading ([Equipment Meter.record-reading](../../resource/equipment-model/equipment-meter.md#operations)).
2. The technician diagnoses, codes symptom and cause, and if the cause changes coverage (an excluded cause), coverage is determined again ([Service Work Order.determine-coverage](../work-effort/service-work-order.md#operations)). *Rules:* [Service Work Order](../work-effort/service-work-order.md#integrity-rules) rule 1; [Warranty or Service Entitlement](../../agreement/agreement/warranty-or-service-entitlement.md#integrity-rules) rule 4.
3. The technician performs the work and records parts used from van stock, with the serial of each serialized part installed and removed ([Inventory Transaction.post](../../resource/inventory-item/inventory-transaction.md#operations), [Serialized Unit.install](../../resource/inventory-item/serialized-unit.md#operations)). *Rules:* [Inventory Transaction](../../resource/inventory-item/inventory-transaction.md#integrity-rules) rules 4 and 5; [Product Genealogy](../../production/production-run/product-genealogy.md#integrity-rules) rule 2.
4. For preventive or inspection work, the technician answers every checklist item and records measurements ([Inspection.record-result](../../quality/quality-plan/inspection.md#operations), [Inspection.decide](../../quality/quality-plan/inspection.md#operations)). *Rules:* [Inspection](../../quality/quality-plan/inspection.md#integrity-rules) rules 1 and 4.
5. The technician records work time ([Time Entry.record](../../workforce/time-entry/time-entry.md#operations)) and the remedy code. *Rules:* [Service Work Order](../work-effort/service-work-order.md#integrity-rules) rule 5.
6. The Customer Contact reviews the work summary and signs with printed name; the signature is captured as evidence with who and when. *Rules:* [Service Event](../service-event/service-event.md#integrity-rules) rule 3.
7. The technician completes the visit ([Service Event.complete](../service-event/service-event.md#operations), [Assignment.complete](../work-effort/assignment.md#operations)) and, when no further visit is needed, the work order ([Service Work Order.complete](../work-effort/service-work-order.md#operations)); the resolution clock stops ([Service Level Clock.stop](../work-effort/service-level-clock.md#operations)) and an included-visit entitlement is consumed ([Warranty or Service Entitlement.consume](../../agreement/agreement/warranty-or-service-entitlement.md#operations)). *Rules:* [Service Work Order](../work-effort/service-work-order.md#integrity-rules) rules 6 and 7; [Service Event](../service-event/service-event.md#integrity-rules) rule 1; [Warranty or Service Entitlement](../../agreement/agreement/warranty-or-service-entitlement.md#integrity-rules) rule 6.
8. A completed preventive occurrence moves the requirement's next due point ([Maintenance Requirement.evaluate-due](../../resource/equipment-model/maintenance-requirement.md#operations)). *Rules:* [Maintenance Requirement](../../resource/equipment-model/maintenance-requirement.md#integrity-rules) rules 2 and 3.

## Alternatives / Conditions

- 2a. The fix needs billable work above the approved amount: the order goes on hold awaiting customer approval and [Obtain Approval for Billable Work](obtain-approval-for-billable-work.md) runs. *Rules:* [Service Work Order](../work-effort/service-work-order.md#integrity-rules) rule 2.
- 3a. A part is needed that is not on the van: the visit is Partially Completed with reason parts needed ([Service Event.complete](../service-event/service-event.md#operations)); the order is held awaiting parts ([Service Work Order.hold](../work-effort/service-work-order.md#operations)) and a new visit scheduled. *Rules:* [Service Event](../service-event/service-event.md#integrity-rules) rule 2; [Service Work Order](../work-effort/service-work-order.md#integrity-rules) rule 4.
- 3b. A removed part is flagged for defective return: an expected return is created and the part is tagged and sent to the branch ([Serialized Unit.return](../../resource/inventory-item/serialized-unit.md#operations)).
- 3c. A part recorded by mistake: the transaction is reversed and van stock restored ([Inventory Transaction.reverse](../../resource/inventory-item/inventory-transaction.md#operations)).
- 4a. A safety-critical checklist item fails and cannot be fixed now: the equipment is taken out of service and tagged ([Equipment.take-out-of-service](../../resource/equipment-model/equipment.md#operations)); the customer is told in writing.
- 6a. The site is unattended or the customer refuses to sign: the reason is recorded; a refusal opens a review by the service manager before billing.
- 7a. Offline: the record is kept on the device with event times and sent on reconnection; conflicting office changes made meanwhile (for example a reassignment) are shown to the dispatcher, not overwritten.
- 7b. The equipment cannot be repaired economically: the remedy records replacement recommended; the customer is offered a quote for new equipment.

## Outcome

The visit, and where finished the work order, is Completed with codes, parts, time, checklist, and acceptance recorded.

## Output

Completed Service Visit; parts-used Inventory Transactions and expected returns; Time Entries; Inspection results; Service Outcome and Finding codes; signature evidence; accepted meter reading; stopped resolution clock.

## Postconditions

The equipment's history shows the work; completed orders are ready for billing review; a repeat failure within the callback period will be linked as a callback.

## Related Use Cases

[Schedule and Dispatch Technician](schedule-and-dispatch-technician.md) precedes it; [Bill Service Work](bill-service-work.md) follows.

## Invoked Entity Operations

[Equipment Meter.record-reading](../../resource/equipment-model/equipment-meter.md#operations); [Service Work Order.determine-coverage](../work-effort/service-work-order.md#operations); [Inventory Transaction.post](../../resource/inventory-item/inventory-transaction.md#operations); [Inventory Transaction.reverse](../../resource/inventory-item/inventory-transaction.md#operations); [Serialized Unit.install](../../resource/inventory-item/serialized-unit.md#operations); [Serialized Unit.return](../../resource/inventory-item/serialized-unit.md#operations); [Inspection.record-result](../../quality/quality-plan/inspection.md#operations); [Inspection.decide](../../quality/quality-plan/inspection.md#operations); [Time Entry.record](../../workforce/time-entry/time-entry.md#operations); [Service Event.complete](../service-event/service-event.md#operations); [Assignment.complete](../work-effort/assignment.md#operations); [Service Work Order.complete](../work-effort/service-work-order.md#operations); [Service Work Order.hold](../work-effort/service-work-order.md#operations); [Service Level Clock.stop](../work-effort/service-level-clock.md#operations); [Warranty or Service Entitlement.consume](../../agreement/agreement/warranty-or-service-entitlement.md#operations); [Maintenance Requirement.evaluate-due](../../resource/equipment-model/maintenance-requirement.md#operations); [Equipment.take-out-of-service](../../resource/equipment-model/equipment.md#operations)
