---
type: entity
title: "Health Coverage"
---

# Health Coverage

Subject: [Insurance Coverage and Claims](../README.md). ABE: [Coverage](README.md).

Specializes: [Coverage](coverage.md). Inherit its meaning; apply the refinements below in this context.

Also known as: Coverage (Health Care), Coverage (Physical Therapy).

## Definition and detail

A Patient's entitlement to health-care services funded by a Payer: an insurer, a public program, an employer, or another third party.

Logical attributes: Coverage Identifier; Coverage Type; Coverage Status; Subscriber Identifier; Member Identifier; Effective From; Effective Through; Payer; Plan reference.

### In industries

- **Coverage** (Physical Therapy): A Patient's entitlement to insured, public, employer-funded, or other third-party-funded therapy services. Attributes: Coverage Identifier; Coverage Type; Coverage Status; Payer; Plan; Member Identifier; Effective From; Effective Through.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#coverage) | Coverage |
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#coverage) | Coverage |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Coverage | covers | [Patient](../../care/patient/patient.md) | M:1 | [health-care](../../../../industry-patterns/health-care.md) |
| [Eligibility Verification](eligibility-verification.md) | evaluates | Coverage | M:1 | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |

## Business participation

Covers a Patient; may govern [Prior Authorizations](../../case/decision/prior-authorization.md) and [Health Care Claims](health-care-claim.md).

## States

draft; active; suspended; terminated; entered-in-error

## Rules

- [coverage-must-be-effective-on-service-date](../../care/rules/coverage-must-be-effective-on-service-date.md)
