---
type: use-case
title: "Log Service Request"
description: "Take a customer's report of a problem with equipment, identify the equipment and site, determine coverage and the service level, and open a Service Work Order with its service level clocks running."
tags: [equipment-service, canonical-model, use-case]
---

# Log Service Request

## Goal

Every reported problem becomes a work order on the right machine at the right site, with its coverage known from the start, a priority, a response and resolution target in the agreement's calendar, and the customer told what happens next.

## Actors

Service coordinator ([Service Coordinator](../../../../industry-patterns/behavior/equipment-service.md#actors-and-roles)) (primary); Customer Contact (reports); service manager (approves goodwill).

## Trigger

A Customer Contact calls, emails, or uses a portal; or connected equipment raises an alarm that the business treats as a request.

## Preconditions

The customer is known, or the coordinator can create the customer and site under the business's rules for new customers.

## Input

Customer and contact; equipment serial number or asset tag (or site and description when unknown); symptom; failure date and time; requested date; site access notes.

## Context

Coverage is decided at intake, not at billing: the coordinator must know whether the work is under warranty, under contract, or billable before dispatching, because billable work may need a quote or a not-to-exceed amount and covered work has a contractual response time. The service level clock starts when the request is logged, not when someone gets to it. One call may report several machines, and one machine may have a lease and a service contract at the same time.

## Flow

1. The coordinator records the request with what the customer reported ([Service Request.submit](../../request/request/service-request.md#operations)). *Rules:* [Service Request](../../request/request/service-request.md#integrity-rules) rule 4.
2. The coordinator identifies the equipment by serial number and confirms the site where it is installed; the symptom is coded. *Rules:* [Equipment](../../resource/equipment-model/equipment.md#integrity-rules) rules 1 and 5.
3. The coordinator qualifies the request (duplicate of an open order, in scope, priority) ([Service Request.qualify](../../request/request/service-request.md#operations)) and converts it into one Service Work Order per machine and service type ([Service Request.convert](../../request/request/service-request.md#operations), [Service Work Order.open](../work-effort/service-work-order.md#operations)). *Rules:* [Service Request](../../request/request/service-request.md#integrity-rules) rule 1.
4. Coverage is determined from the entitlements active on the failure date ([Service Work Order.determine-coverage](../work-effort/service-work-order.md#operations), [Warranty or Service Entitlement.check-coverage](../../agreement/agreement/warranty-or-service-entitlement.md#operations)). *Rules:* [Service Work Order](../work-effort/service-work-order.md#integrity-rules) rule 1; [Warranty or Service Entitlement](../../agreement/agreement/warranty-or-service-entitlement.md#integrity-rules) rules 1, 2 and 3.
5. The response and resolution clocks start from the time the request was logged, with the target for the priority and the entitlement's Service Level Agreement ([Service Level Clock.start](../work-effort/service-level-clock.md#operations)). *Rules:* [Service Level Clock](../work-effort/service-level-clock.md#integrity-rules) rules 1 and 2.
6. The coordinator tells the customer the work order number, the coverage, the response target, and, for billable work, the rates and any approval needed.

## Alternatives / Conditions

- 2a. Equipment not found: the coordinator registers it with the customer's details as unverified ([Equipment.register](../../resource/equipment-model/equipment.md#operations)); the technician verifies the serial number on site.
- 2b. Equipment found at a different site from the one the customer gives: the coordinator records the reported site on the order; the move is confirmed on site ([Equipment.relocate](../../resource/equipment-model/equipment.md#operations)).
- 3a. An order is already open for the same machine and symptom: the request is linked to it and not converted; the customer is told.
- 3b. The request is out of scope (equipment not serviced by the business): it is declined with the reason ([Service Request.decline](../../request/request/service-request.md#operations)). *Rules:* [Service Request](../../request/request/service-request.md#integrity-rules) rule 2.
- 3c. Information is missing (serial number, access): the request waits for it ([Service Request.request-information](../../request/request/service-request.md#operations)); the clock is paused only if the agreement lists awaiting customer response. *Rules:* [Service Request](../../request/request/service-request.md#integrity-rules) rule 3; [Service Level Clock](../work-effort/service-level-clock.md#integrity-rules) rule 3.
- 4a. No active entitlement: the work is billable; the coordinator records the customer's approval of rates or a not-to-exceed amount, or the work goes to [Obtain Approval for Billable Work](obtain-approval-for-billable-work.md).
- 4b. Entitlement suspended (unpaid contract): the work is billable unless the service manager approves goodwill. *Rules:* [Warranty or Service Entitlement](../../agreement/agreement/warranty-or-service-entitlement.md#integrity-rules) rule 5.
- 4c. Cause excluded (accident, misuse): known only after diagnosis; coverage is determined again then. *Rules:* [Warranty or Service Entitlement](../../agreement/agreement/warranty-or-service-entitlement.md#integrity-rules) rule 4.
- 5a. The customer asks for a later appointment than the response target: the clock is paused with that reason if the agreement allows it.
- 6a. Depot repair: the customer is issued a Return Material Authorization and the order starts when the unit is received.

## Outcome

A Service Work Order is open with equipment, site, symptom, priority, coverage, and running service level clocks.

## Output

Service Request (converted); Service Work Order; coverage determination; Service Level Clocks; customer notification.

## Postconditions

The order is ready for scheduling; the clocks are visible to dispatch with their warning thresholds.

## Related Use Cases

[Schedule and Dispatch Technician](schedule-and-dispatch-technician.md) follows; [Obtain Approval for Billable Work](obtain-approval-for-billable-work.md) for billable work over the approval limit.

## Invoked Entity Operations

[Service Request.submit](../../request/request/service-request.md#operations); [Service Request.qualify](../../request/request/service-request.md#operations); [Service Request.convert](../../request/request/service-request.md#operations); [Service Request.decline](../../request/request/service-request.md#operations); [Service Request.request-information](../../request/request/service-request.md#operations); [Service Work Order.open](../work-effort/service-work-order.md#operations); [Service Work Order.determine-coverage](../work-effort/service-work-order.md#operations); [Warranty or Service Entitlement.check-coverage](../../agreement/agreement/warranty-or-service-entitlement.md#operations); [Service Level Clock.start](../work-effort/service-level-clock.md#operations); [Equipment.register](../../resource/equipment-model/equipment.md#operations); [Equipment.relocate](../../resource/equipment-model/equipment.md#operations)
