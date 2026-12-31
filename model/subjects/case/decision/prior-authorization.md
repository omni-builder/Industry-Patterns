---
type: entity
title: "Prior Authorization"
---

# Prior Authorization

Subject: [Cases and Decisions](../README.md).

Specializes: [Authorization](authorization.md). Inherit its meaning; apply the refinements below in this context.

Also known as: Authorization (Health Care), Therapy Authorization (Physical Therapy).

## Definition and detail

An approval, given before service by a Payer, employer, case manager, or the provider organization, that permits specified care or its funding for a Patient under stated conditions, quantities, and dates.

Logical attributes: Authorization Identifier; Authorization Number; Authorization Type; Authorization Status; Requested Date; Decision Date; Effective From; Effective Through; Authorized Quantity; Conditions.

### In industries

- **Authorization** (Health Care): Requested by the ordering or rendering Provider's office from the Payer (or its utilization-management vendor) with the clinical documentation for the service; the Payer may approve, approve fewer units or a shorter period, pend for more information, or deny with a specific reason and offer a peer-to-peer review with its medical reviewer. Under the federal prior-authorization rule, Medicare Advantage, Medicaid, CHIP and marketplace plans must decide expedited requests within 72 hours and standard requests within 7 calendar days. Attributes: Authorization Identifier; Authorization Number; Authorization Status; Payer; Health Coverage; Patient; Requesting Provider; Rendering Provider and Location; Service Codes; Diagnoses; Requested Quantity; Approved Quantity and unit (visits, units, days); Used Quantity; Effective From; Effective Through; Urgency (standard or expedited); Decision Due; Decision Reason; Peer-to-Peer Offered and Held; Payer Reference.
- **Therapy Authorization** (Physical Therapy): A Payer, employer, case-manager, or organizational decision permitting specified therapy services under stated conditions, counted in visits or units. Many payers authorize an initial block (for example 6 visits) and then require a progress report to extend. Attributes: Authorization Identifier; Authorization Number; Authorization Status; Requested Date; Decision Date; Effective From; Effective Through; Authorized Visits or Units; Used Visits or Units; Remaining Visits or Units; Alert Threshold; Service Scope; Conditions.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#coverage-eligibility-and-authorization) | Authorization |
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#coverage-and-authorization) | Therapy Authorization |
| X12 278 (standard) | Health Care Services Review: Request for Review and Response |
| HL7 FHIR (standard) | Claim (use preauthorization); ClaimResponse |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Authorization | authorizes | [Service Request](../../request/request/health-care-service-request.md) | M:M | [health-care](../../../../industry-patterns/health-care.md) |
| [Claim Line](../../coverage/coverage/claim-line.md) | cites | Authorization | M:0..1 | [health-care](../../../../industry-patterns/health-care.md) |
| [Appeal](../../care/claim-adjudication/appeal.md) | contests | Authorization | M:0..1 | [health-care](../../../../industry-patterns/health-care.md) |
| [Therapy Visit](../../care/encounter/therapy-visit.md) | consumes | Therapy Authorization | M:0..1 | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |

## Lifecycle

- **Draft → Requested**: the request with its clinical documentation is sent to the Payer; the decision due date is set from the urgency.
- **Requested → Pended** and back: the Payer asks for more information; the clock the Payer must meet restarts or pauses as its rules say.
- **Requested or Pended → Approved** or **Partially Approved** (fewer units, visits or days than requested, or a shorter period).
- **Requested or Pended → Denied**: with a specific reason; a peer-to-peer review may be held and may change the decision to approved, or the denial is pursued by an [Appeal](../../care/claim-adjudication/appeal.md).
- **Approved → Exhausted**: the used quantity reaches the approved quantity; **Approved → Expired**: the effective-through date passes. An extension is a new request referencing this one.
- **Any before use → Cancelled** (the service is no longer planned) or **Revoked** by the Payer. Denied, Exhausted, Expired, Cancelled and Revoked are terminal.

## Operations

- request
- pend
- approve
- deny
- record-peer-to-peer
- consume
- release
- extend
- expire

## Integrity rules

1. A service performed under an authorization must match its Patient, service codes, rendering Provider or Location where stated, quantity and dates ([authorized-service-must-match-conditions](../../care/rules/authorized-service-must-match-conditions.md)); an authorization never replaces the Patient's consent or the clinical order ([authorization-does-not-replace-consent](../../care/rules/authorization-does-not-replace-consent.md)).
2. Each delivered service that falls under the authorization consumes its quantity on the date of service, in the authorization's unit (visits or units); cancelling or voiding the service releases what it consumed.
3. A service is refused for billing to the Payer when the remaining quantity is zero or the date is outside the effective period, unless an extension is pending and the business's policy allows treating at risk, the Patient signs a financial agreement, or another payer is billed.
4. When the remaining quantity reaches the alert threshold (for example two visits remaining or 80 % used) or the effective-through date is within the period the business sets (for example 7 days), the scheduler and treating Provider are alerted and an extension request with a current progress report is prepared.
5. A Payer decision is recorded with its decision date and, for a denial or partial approval, its specific reason; the decision due date is tracked against the Payer's required turnaround (72 hours expedited, 7 calendar days standard for the payers the federal rule covers).
6. A retroactive authorization is recorded only where the Payer's policy allows it and within its window; otherwise services already performed without one are billed as unauthorized and worked as denials.
