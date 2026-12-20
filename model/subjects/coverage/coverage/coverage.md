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

- **Coverage** (Insurance): A Policy-level grant of protection derived from a Coverage Definition. Attributes: Coverage Identifier; Coverage Code; Coverage Status; Effective From; Effective Through; Limit Amount; Deductible Amount; Coinsurance Percentage; Premium.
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
| Coverage | has | Coverage Term or Exclusion (review) | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| [Claim Exposure](../loss-event/claim-exposure.md) | evaluates | Coverage | M:1 | [insurance](../../../../industry-patterns/insurance.md) |

## Operations

- record
- verify
- activate
- terminate
