---
type: use-case
title: "Order Service"
description: "Request a test, procedure, therapy or referral for a Patient, with reason, priority and the payer requirements it triggers, and track it until fulfilled, revoked or completed."
tags: [health-care, canonical-model, use-case]
---

# Order Service

## Goal

A signed, specific request reaches the performer with what it needs to act (reason, diagnosis, priority, instructions), and the authorization it needs is started before the service is scheduled.

## Actors

Ordering [Provider](../roles/provider.md) (primary); performing department or organization; [Care Coordinator](../roles/care-coordinator.md) or authorization staff.

## Trigger

During or after an encounter the Provider decides a service is needed.

## Preconditions

The Patient is identified; the Provider's role allows ordering the service.

## Input

Service, reason and diagnosis, priority, frequency or quantity, instructions, performer if chosen.

## Context

Orders for imaging, procedures and therapy often need prior authorization; the performer must hold the signed order (for example a therapy referral or a laboratory order with a diagnosis supporting medical necessity). Unfulfilled orders are a safety risk (a test ordered but never done), so open orders are tracked until completed or cancelled.

## Flow

1. The Provider drafts the request with service, reason, diagnoses and priority ([Service Request.draft](../../request/request/health-care-service-request.md#operations)).
2. The system checks the requester's scope and the Patient's coverage rules (authorization required, medical-necessity diagnosis list). *Rules:* [Health Care Service Request](../../request/request/health-care-service-request.md#integrity-rules) rule 1; [provider-must-act-within-active-scope](../rules/provider-must-act-within-active-scope.md).
3. The Provider signs and submits it ([Service Request.submit](../../request/request/health-care-service-request.md#operations)).
4. When authorization is required, it is requested and the request is held for scheduling ([Service Request.hold](../../request/request/health-care-service-request.md#operations); [Request Prior Authorization](request-prior-authorization.md)). *Rules:* [Health Care Service Request](../../request/request/health-care-service-request.md#integrity-rules) rule 3.
5. The performer accepts it and schedules the service ([Service Request.accept](../../request/request/health-care-service-request.md#operations); [Schedule Appointment](schedule-appointment.md)).
6. When every requested service is delivered the request is completed ([Service Request.complete](../../request/request/health-care-service-request.md#operations)). *Rules:* [Health Care Service Request](../../request/request/health-care-service-request.md#integrity-rules) rule 2.

## Alternatives / Conditions

- 2a. The diagnosis does not support medical necessity for a Medicare service: the Provider adds a supporting diagnosis if documented, or the Patient is given an ABN before the service.
- 5a. The performer rejects it (wrong service, missing information): the reason is returned to the Provider ([Service Request.reject](../../request/request/health-care-service-request.md#operations)).
- 6a. The order is no longer needed: it is revoked with a reason ([Service Request.revoke](../../request/request/health-care-service-request.md#operations)).
- 6b. The order has not been fulfilled within the expected period: it is flagged to the ordering Provider.

## Outcome

A signed request that is fulfilled, or revoked with a reason.

## Output

Service request; authorization request if needed; scheduled service.

## Postconditions

Every delivery for the request references it.

## Related Use Cases

[Conduct Encounter](conduct-encounter.md) precedes it; [Request Prior Authorization](request-prior-authorization.md) and [Complete Service Delivery](complete-service-delivery.md) follow.

## Invoked Entity Operations

[Service Request.draft](../../request/request/health-care-service-request.md#operations); [Service Request.submit](../../request/request/health-care-service-request.md#operations); [Service Request.hold](../../request/request/health-care-service-request.md#operations); [Service Request.accept](../../request/request/health-care-service-request.md#operations); [Service Request.reject](../../request/request/health-care-service-request.md#operations); [Service Request.revoke](../../request/request/health-care-service-request.md#operations); [Service Request.complete](../../request/request/health-care-service-request.md#operations)

## Role definitions

- [Provider](../roles/provider.md)
- [Care Coordinator](../roles/care-coordinator.md)
- [Patient](../roles/patient.md)
