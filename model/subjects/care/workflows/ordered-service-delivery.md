---
type: workflow
title: "Ordered Service Delivery"
description: "Coordinate a clinical need from order through authorization and completed delivery."
tags: [health-care, canonical-model, workflow]
---

# Ordered Service Delivery

## Purpose

Coordinate a clinical need from order through authorization and completed delivery.

## Trigger

A Provider determines that a Patient needs a service.

## Participants / Roles

Provider; Patient; Care Coordinator; Billing Specialist; Payer Reviewer.

## Steps

1. [Order Service](../use-cases/order-service.md).
2. [Capture Consent](../use-cases/capture-consent.md) when required.
3. [Request Prior Authorization](../use-cases/request-prior-authorization.md) when the Payer requires it; the request is held for scheduling until approved.
4. [Schedule Appointment](../use-cases/schedule-appointment.md) for the performance, within the authorized dates and quantity.
5. [Complete Service Delivery](../use-cases/complete-service-delivery.md).

## Resulting States / Transitions

Service Request completed; Authorization decided; Service Delivery completed.

## Exceptions / Alternate Paths

Patient refusal; denied Authorization; partial delivery; cancellation; emergency basis.

## Related Use Cases

Linked in the steps above.

## Related Rules

- [provider-must-act-within-active-scope](../rules/provider-must-act-within-active-scope.md)
- [authorization-does-not-replace-consent](../rules/authorization-does-not-replace-consent.md)
- [service-delivery-must-trace-to-request-or-plan](../rules/service-delivery-must-trace-to-request-or-plan.md)


## Role definitions

- [Billing Specialist](../roles/billing-specialist.md)
- [Care Coordinator](../roles/care-coordinator.md)
- [Patient](../roles/patient.md)
- [Payer Reviewer](../roles/payer-reviewer.md)
- [Provider](../roles/provider.md)
