---
type: entity
title: "Health Care Claim"
---

# Health Care Claim

Subject: [Insurance Coverage and Claims](../README.md). ABE: [Coverage](README.md).

Specializes: [Claim](claim.md). Inherit its meaning; apply the refinements below in this context.

Also known as: Claim (Health Care), Claim (Physical Therapy).

## Definition and detail

A Claim a Provider submits to a Payer for adjudication and payment of covered health-care services delivered to a Patient, itemized in Claim Lines.

Logical attributes: Claim Identifier; Claim Number; Claim Type; Claim Status; Submitted Date; Service Period Start; Service Period End; Total Claimed Amount; Patient; Provider; Payer.

### In industries

- **Claim** (Physical Therapy): A request to a Payer for adjudication of covered therapy services. Attributes: Claim Identifier; Claim Number; Claim Status; Submitted Date; Patient; Provider; Payer; Service Period; Total Claimed Amount.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#claim) | Claim |
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#claim) | Claim |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Claim | contains | [Claim Line](claim-line.md) | 1:M | [health-care](../../../../industry-patterns/health-care.md) |
| Claim | receives | [Adjudication](claim-assessment.md) | 1:M | [health-care](../../../../industry-patterns/health-care.md) |
| Claim | contains | [Claim Line](claim-line.md) | 1:M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| Claim | receives | [Adjudication](claim-assessment.md) | 1:M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |

## Business participation

Contains Claim Lines; references [Health Coverage](health-coverage.md) and [Prior Authorization](../../case/decision/prior-authorization.md); receives Adjudications and Payments.

## States

draft; submitted; acknowledged; in-review; adjudicated; rejected; denied; partially-paid; paid; appealed; closed; voided

## Rules

- [claim-line-must-trace-to-delivered-service](../../care/rules/claim-line-must-trace-to-delivered-service.md)
- [claim-totals-must-reconcile](../../care/rules/claim-totals-must-reconcile.md)
