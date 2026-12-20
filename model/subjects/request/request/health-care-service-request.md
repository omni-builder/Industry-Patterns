---
type: entity
title: "Health Care Service Request"
---

# Health Care Service Request

Subject: [Requests, Quotes, and Orders](../README.md). ABE: [Request](README.md).

Specializes: [Service Request](service-request.md). Inherit its meaning; apply the refinements below in this context.

Also known as: Service Request (Health Care).

## Definition and detail

A clinician's request or order for an evaluation, procedure, diagnostic test, therapy, referral, consultation, device, or other [Health Care Service](../../care/health-care-service/health-care-service.md) for a Patient.

Logical attributes: Service Request Identifier; Request Type; Service Code; Request Status; Intent (proposal, plan, order); Priority (routine, urgent, stat); Patient; Encounter; Authored Date; Requester (ordering Provider and NPI); Requested Performer; Occurrence Window; Quantity (for example visits per week for a number of weeks); Reason and Diagnoses; Authorization Required Indicator; Signature Date.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#service-request) | Service Request |
| HL7 FHIR (standard) | ServiceRequest |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Service Request | requests | [Health Care Service](../../care/health-care-service/health-care-service.md) | M:1 | [health-care](../../../../industry-patterns/health-care.md) |
| Service Request | is fulfilled by | [Service Delivery](../../fulfillment/fulfillment/fulfillment.md) | 1:0..M | [health-care](../../../../industry-patterns/health-care.md) |
| Service Request | is basis for | [Procedure](../../care/observation/procedure.md) | 1:0..M | [health-care](../../../../industry-patterns/health-care.md) |
| [Authorization](../../case/decision/prior-authorization.md) | authorizes | Service Request | M:M | [health-care](../../../../industry-patterns/health-care.md) |

## Lifecycle

- **Draft → Active**: the ordering Provider signs it.
- **Active → Accepted**: the performing organization accepts it and schedules; **Active → Rejected** by the performer with a reason; terminal.
- **Accepted → In Progress → Completed**: the first delivery starts it; it completes when the requested quantity is delivered or the performer closes it; terminal.
- **Active, Accepted or In Progress → On Hold** and back (awaiting authorization, Patient unavailable).
- **Active or Accepted → Revoked** by the requester, or **Cancelled**; terminal. **Any → Entered in Error**; terminal.

## Operations

- draft
- submit
- accept
- reject
- hold
- revoke
- complete

## Integrity rules

1. A request cannot be submitted without a Patient, a service, a reason or diagnosis, and a requester whose scope permits ordering that service; it becomes active only when signed and dated.
2. Every delivery that fulfills it references it ([service-delivery-must-trace-to-request-or-plan](../../care/rules/service-delivery-must-trace-to-request-or-plan.md)); deliveries beyond the requested quantity or after its occurrence window need a new or amended request.
3. When the Patient's Payer requires prior authorization for the service, the request stays on hold for scheduling beyond the first service the Payer exempts until an approved authorization covers it, unless the request is urgent and the business's urgent-care policy applies.
