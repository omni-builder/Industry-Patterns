---
type: entity
title: "Prior Authorization"
---

# Prior Authorization

Subject: [Cases and Decisions](../README.md). ABE: [Decision](README.md).

Specializes: [Authorization](authorization.md). Inherit its meaning; apply the refinements below in this context.

Also known as: Authorization (Health Care), Therapy Authorization (Physical Therapy).

## Definition and detail

An approval, given before service by a Payer, employer, case manager, or the provider organization, that permits specified care or its funding for a Patient under stated conditions, quantities, and dates.

Logical attributes: Authorization Identifier; Authorization Number; Authorization Type; Authorization Status; Requested Date; Decision Date; Effective From; Effective Through; Authorized Quantity; Conditions.

### In industries

- **Therapy Authorization** (Physical Therapy): A Payer, employer, case-manager, or organizational decision permitting specified therapy services under stated conditions, counted in visits or units. Attributes: Authorization Identifier; Authorization Number; Authorization Status; Requested Date; Decision Date; Effective From; Effective Through; Authorized Visits or Units; Used Visits or Units; Service Scope; Conditions.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#authorization) | Authorization |
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#therapy-authorization) | Therapy Authorization |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Authorization | authorizes | Service Request or Service Delivery (review) | M:M | [health-care](../../../../industry-patterns/health-care.md) |
| Therapy Authorization | authorizes | Episode, Visit, or Service (review) | 1:M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |

## Business participation

Concerns a Patient and their [Health Coverage](../../coverage/coverage/health-coverage.md); authorizes Service Requests or Deliveries.

## States

draft; requested; in-review; approved; partially-approved; denied; expired; revoked

## Rules

- [authorization-does-not-replace-consent](../../care/rules/authorization-does-not-replace-consent.md)
- [authorized-service-must-match-conditions](../../care/rules/authorized-service-must-match-conditions.md)
