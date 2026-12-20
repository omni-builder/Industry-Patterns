---
type: use-case
title: "Complete Service Delivery"
description: "Perform an ordered or planned service, record its result, and complete it so that it can be reported, charged and checked against its order and authorization."
tags: [health-care, canonical-model, use-case]
---

# Complete Service Delivery

## Goal

The service the order or plan asked for is performed, by someone allowed to perform it, and its result, quantity and performer are recorded and traceable to the order, the authorization and the charge.

## Actors

Performing [Provider](../roles/provider.md) or department (primary); ordering Provider (receives the result); Patient.

## Trigger

A scheduled ordered or planned service begins (a test, procedure, imaging study, therapy session, home visit).

## Preconditions

A signed request or an active plan activity exists; any required authorization is approved; the Patient is checked in.

## Input

Service request or planned activity; performer; materials and devices used; results.

## Context

Health care delivers most services against an order (laboratory, imaging, therapy) or a care plan (home health, chronic-care visits). Payers audit that the order existed and was signed before the service, that the performer was qualified, and that the quantity matches the authorization. A delivery with no order, or beyond it, is a compliance finding.

## Flow

1. The performer starts the delivery against the request or plan activity ([Fulfillment.start](../../fulfillment/fulfillment/fulfillment.md#operations)). *Rules:* [service-delivery-must-trace-to-request-or-plan](../rules/service-delivery-must-trace-to-request-or-plan.md); [provider-must-act-within-active-scope](../rules/provider-must-act-within-active-scope.md).
2. The system checks that the service, date and quantity fall within the authorization. *Rules:* [authorized-service-must-match-conditions](../rules/authorized-service-must-match-conditions.md).
3. The service is performed and recorded as a procedure with its performer, time and body site ([Procedure.perform](../observation/procedure.md#operations); [Procedure.complete](../observation/procedure.md#operations)); results are recorded as observations ([Record Observation](record-observation.md)).
4. The result is recorded on the delivery ([Fulfillment.record-result](../../fulfillment/fulfillment/fulfillment.md#operations)).
5. The delivery is completed; it consumes the authorization and produces the charges ([Fulfillment.complete](../../fulfillment/fulfillment/fulfillment.md#operations); [Prior Authorization.consume](../../case/decision/prior-authorization.md#operations)). *Rules:* [service-delivery-requires-traceability](../rules/service-delivery-requires-traceability.md); [claim-line-must-trace-to-delivered-service](../rules/claim-line-must-trace-to-delivered-service.md).
6. The result is sent to the ordering Provider, and the request is completed when all its services are delivered.

## Alternatives / Conditions

- 2a. The authorization does not cover the service or quantity: the performer stops and the scheduler or authorization staff resolve it, or the Patient signs a financial agreement.
- 3a. The service is stopped partway (Patient intolerance, equipment failure): the delivery records what was done and the reason; a reduced-service or discontinued-procedure modifier applies to the charge.
- 5a. The delivery is cancelled before it starts: nothing is consumed ([Fulfillment.cancel](../../fulfillment/fulfillment/fulfillment.md#operations); [Prior Authorization.release](../../case/decision/prior-authorization.md#operations)).
- 5b. A completed delivery is corrected (wrong quantity or performer): it is corrected with a reason; a charge already billed is replaced ([Fulfillment.correct](../../fulfillment/fulfillment/fulfillment.md#operations)).

## Outcome

A completed delivery with its result, performer, quantity and link to its order and authorization.

## Output

Delivery record; procedure; results; charges; authorization consumption.

## Postconditions

The order shows what remains to be delivered; the ordering Provider has the result.

## Related Use Cases

[Order Service](order-service.md) precedes it; [Submit Claim](submit-claim.md) bills it; [Record Therapy Visit and Derive Billable Units](record-therapy-visit.md) is the therapy form.

## Invoked Entity Operations

[Fulfillment.start](../../fulfillment/fulfillment/fulfillment.md#operations); [Fulfillment.record-result](../../fulfillment/fulfillment/fulfillment.md#operations); [Fulfillment.complete](../../fulfillment/fulfillment/fulfillment.md#operations); [Fulfillment.cancel](../../fulfillment/fulfillment/fulfillment.md#operations); [Fulfillment.correct](../../fulfillment/fulfillment/fulfillment.md#operations); [Prior Authorization.consume](../../case/decision/prior-authorization.md#operations); [Prior Authorization.release](../../case/decision/prior-authorization.md#operations); [Procedure.perform](../observation/procedure.md#operations); [Procedure.complete](../observation/procedure.md#operations)

## Role definitions

- [Provider](../roles/provider.md)
- [Patient](../roles/patient.md)
