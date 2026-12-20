---
type: use-case
title: "Generate Maintenance Work from Meter Reading"
description: "Validate a meter reading, accept it, project the equipment's maintenance due points from calendar and meter triggers, and generate preventive Service Work Orders inside the lead time."
tags: [equipment-service, canonical-model, use-case]
---

# Generate Maintenance Work from Meter Reading

## Goal

Preventive and regulated maintenance is done inside its tolerance window, triggered by whichever comes first of calendar time and actual use, and never by a wrong reading.

## Actors

Service coordinator or planner ([Service Coordinator](../../../../industry-patterns/behavior/equipment-service.md#actors-and-roles)) (primary); Technician or Customer Contact (reports readings); connected equipment (sends readings); service manager (reviews held readings).

## Trigger

A meter reading arrives (from a visit, the customer, a telematics feed); or the daily maintenance evaluation runs for calendar triggers.

## Preconditions

The equipment has an active [Equipment Meter](../../resource/equipment-model/equipment-meter.md) for the trigger's meter type, and active [Maintenance Requirements](../../resource/equipment-model/maintenance-requirement.md) apply to it through its model or a [Service Plan](../../request/request/service-plan.md).

## Input

Equipment; meter; reading value and time; source of the reading.

## Context

Meter readings are entered by people and devices with different reliability. A typing error of one extra digit makes a machine look overdue for every service; a reading lower than the last one may be a rollover, a replaced meter, or a mistake. Only accepted readings move due points. Lead time is needed because parts and technicians must be arranged before the due date. Fixed scheduling keeps intervals on the plan's grid; floating scheduling counts from the last completion.

## Flow

1. The reading is recorded against the meter ([Equipment Meter.record-reading](../../resource/equipment-model/equipment-meter.md#operations), [Usage Record.record](../../measurement/usage-record/usage-record.md#operations)). *Rules:* [Equipment Meter](../../resource/equipment-model/equipment-meter.md#integrity-rules) rule 3.
2. The reading is validated against the last accepted reading and the plausible daily use for the meter type. *Rules:* [Equipment Meter](../../resource/equipment-model/equipment-meter.md#integrity-rules) rules 1 and 2.
3. A valid reading is accepted ([Equipment Meter.accept-reading](../../resource/equipment-model/equipment-meter.md#operations)); the meter's average daily use is updated.
4. Each applicable requirement evaluates its next due point from the calendar interval and from the meter interval projected to a date, whichever comes first ([Maintenance Requirement.evaluate-due](../../resource/equipment-model/maintenance-requirement.md#operations)). *Rules:* [Maintenance Requirement](../../resource/equipment-model/maintenance-requirement.md#integrity-rules) rules 1, 3, 4 and 6; [Equipment Meter](../../resource/equipment-model/equipment-meter.md#integrity-rules) rule 5.
5. When the projected due date is inside the requirement's generation lead time and no occurrence is open, the equipment's Service Plan generates the occurrence as a preventive Service Work Order, with the service type, checklist, and required parts from the requirement ([Service Plan.generate-occurrence](../../request/request/service-plan.md#operations); [Service Work Order.open](../work-effort/service-work-order.md#operations); [Service Plan](../../request/request/service-plan.md#integrity-rules) rules 1–3). *Rules:* [Maintenance Requirement](../../resource/equipment-model/maintenance-requirement.md#integrity-rules) rule 5.
6. Coverage is determined for the planned service date, and an included-visit entitlement is noted for consumption at completion ([Service Work Order.determine-coverage](../work-effort/service-work-order.md#operations), [Warranty or Service Entitlement.check-coverage](../../agreement/agreement/warranty-or-service-entitlement.md#operations)). *Rules:* [Warranty or Service Entitlement](../../agreement/agreement/warranty-or-service-entitlement.md#integrity-rules) rule 6.
7. The coordinator agrees a window with the customer inside the tolerance window ([Schedule and Dispatch Technician](schedule-and-dispatch-technician.md)).

## Alternatives / Conditions

- 2a. Reading lower than the last accepted one, near the meter's maximum: recorded as a rollover and accepted.
- 2b. Reading lower after the meter was replaced: the old meter is closed with its final reading and the new one installed with its start reading ([Equipment Meter.replace](../../resource/equipment-model/equipment-meter.md#operations)); lifetime use carries over. *Rules:* [Equipment Meter](../../resource/equipment-model/equipment-meter.md#integrity-rules) rule 4.
- 2c. Reading implausible (more use than the meter type allows for the elapsed time, or lower with no explanation): held for review; due points do not move. The reviewer corrects it ([Usage Record.correct](../../measurement/usage-record/usage-record.md#operations)) or accepts it.
- 4a. No reading received for longer than the expected interval: the projection uses the last average and the customer is asked for a reading.
- 4b. Several requirements fall due together (250-hour and 500-hour services): the larger service, which includes the smaller one, is generated and the smaller occurrence is completed by it.
- 5a. A due occurrence passes its late tolerance without completion: it is marked Overdue; for regulated maintenance, the equipment is taken out of service until it is done ([Equipment.take-out-of-service](../../resource/equipment-model/equipment.md#operations)). *Rules:* [Equipment](../../resource/equipment-model/equipment.md#integrity-rules) rule 4.
- 6a. The included visits are used up: the order is billable; the customer is told before scheduling.

## Outcome

The reading is accepted or held; due preventive work exists as Service Work Orders inside the lead time.

## Output

Accepted or held reading; updated due points; preventive Service Work Orders; overdue notices.

## Postconditions

Each generated order traces to the requirement and the occurrence that produced it; the next due point is computed when the order completes.

## Related Use Cases

[Schedule and Dispatch Technician](schedule-and-dispatch-technician.md) and [Complete Service Visit](complete-service-visit.md) follow.

## Invoked Entity Operations

[Equipment Meter.record-reading](../../resource/equipment-model/equipment-meter.md#operations); [Usage Record.record](../../measurement/usage-record/usage-record.md#operations); [Equipment Meter.accept-reading](../../resource/equipment-model/equipment-meter.md#operations); [Equipment Meter.replace](../../resource/equipment-model/equipment-meter.md#operations); [Usage Record.correct](../../measurement/usage-record/usage-record.md#operations); [Maintenance Requirement.evaluate-due](../../resource/equipment-model/maintenance-requirement.md#operations); [Service Work Order.open](../work-effort/service-work-order.md#operations); [Service Work Order.determine-coverage](../work-effort/service-work-order.md#operations); [Warranty or Service Entitlement.check-coverage](../../agreement/agreement/warranty-or-service-entitlement.md#operations); [Equipment.take-out-of-service](../../resource/equipment-model/equipment.md#operations); [Service Plan.generate-occurrence](../../request/request/service-plan.md#operations)
