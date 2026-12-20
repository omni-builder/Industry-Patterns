---
type: entity
title: "Claim Line"
---

# Claim Line

Subject: [Insurance Coverage and Claims](../README.md). ABE: [Coverage](README.md).

## Definition and detail

One billed service or charge within a [Health Care Claim](health-care-claim.md), adjudicated on its own.

Logical attributes: Claim Line Identifier; Line Number; Service Code; Service Date; Quantity; Claimed Amount; Diagnosis reference; Authorization reference.

### In industries

- **Claim Line** (Physical Therapy): A billed therapy service or charge within a Claim, measured in units. Attributes: Claim Line Identifier; Line Number; Service Code; Service Date; Units; Claimed Amount; Diagnosis Reference; Authorization Reference; Rendering Provider; Charge Reference.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#claim-line) | Claim Line |
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#claim-line) | Claim Line |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Claim](health-care-claim.md) | contains | Claim Line | 1:M | [health-care](../../../../industry-patterns/health-care.md) |
| Claim Line | references | Charge or Service Delivery (review) | M:1 | [health-care](../../../../industry-patterns/health-care.md) |
| [Claim](health-care-claim.md) | contains | Claim Line | 1:M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| Claim Line | references | [Therapy Charge](../../finance/invoice/charge.md) | M:1 | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |

## Business participation

Belongs to one Health Care Claim; references a Service Delivery or Charge; receives line adjudication.

## Operations

- add
- validate
- adjust
- remove-before-submission

## States

draft; validated; submitted; adjudicated; denied; paid

## Rules

- [claim-line-must-trace-to-delivered-service](../../care/rules/claim-line-must-trace-to-delivered-service.md)
