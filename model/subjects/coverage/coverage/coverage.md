---
type: entity
title: "Coverage"
---

# Coverage

Subject: [Insurance Coverage and Claims](../README.md). ABE: [Coverage](README.md).

Also known as: Coverage (Insurance).

## Definition and detail

Contractual protection or entitlement, granted under an Agreement, that funds, indemnifies, or provides a defined risk or service for a covered Party or object during a stated period.

Logical attributes: Coverage Identifier; Coverage Type; Coverage Status; Covering Agreement; Covered Party or Object; Effective From; Effective Through.

### In industries

- **Coverage** (Insurance): A grant of protection on one version of a [Policy](../policy/policy.md), derived from a [Coverage Definition](../insurance-product/coverage-definition.md), with its limits and deductibles held as [Coverage Terms](../policy/coverage-term.md) and its exclusions as [Exclusions](../policy/exclusion.md). It is what a [Claim Exposure](../loss-event/claim-exposure.md) is assessed, reserved and paid against, and what premium is written for, so it carries the statistical codes used for premium and loss reporting. Attributes: Coverage Identifier; Coverage Code; Coverage Definition; Coverage Status; Effective From; Effective Through; Insured Object; Coverage Trigger (occurrence or claims-made); Retroactive Date; Extended Reporting Period; Premium; Annual Statement Line; Statistical Coverage Code; Class Code; Territory. Rules: its dates lie within its Policy Period except a granted extended reporting period; a Coverage removed by a policy change keeps its history and still responds to losses dated before the removal.
- **Coverage** (Health Care, Physical Therapy): A Patient's entitlement to services funded by a Payer, with its own lifecycle and rules: see [Health Coverage](health-coverage.md).

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#coverage) | Coverage |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Policy](../policy/policy.md) | contains | Coverage | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| Coverage | derives from | [Coverage Definition](../insurance-product/coverage-definition.md) | M:1 | [insurance](../../../../industry-patterns/insurance.md) |
| Coverage | has | [Coverage Term](../policy/coverage-term.md) | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| Coverage | is subject to | [Exclusion](../policy/exclusion.md) | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| Coverage | protects | [Insured Object](../policy/insured-object.md) | M:0..1 | [insurance](../../../../industry-patterns/insurance.md) |
| Coverage | produces | [Premium](../premium/premium.md) | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| [Claim Exposure](../loss-event/claim-exposure.md) | evaluates | Coverage | M:1 | [insurance](../../../../industry-patterns/insurance.md) |
| [Quote Option](../underwriting-case/quote-option.md) | proposes | Coverage | 1:M | [insurance](../../../../industry-patterns/insurance.md) |

## Operations

- record
- verify
- activate
- terminate
