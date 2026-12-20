---
type: entity
title: "Coverage Term"
---

# Coverage Term

Subject: [Insurance Coverage and Claims](../README.md). ABE: [Policy](README.md).

## Definition and detail

A structured parameter of a [Coverage](../coverage/coverage.md) that sets how much is paid and when: a limit, sublimit, deductible, self-insured retention, coinsurance percentage, waiting period, attachment point, or territory, together with the basis it applies per.

Logical attributes: Coverage Term Identifier; Term Type; Applies Per (occurrence, accident, claim, person, policy term aggregate); Term Value; Unit; Currency; Effective From; Effective Through.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#coverage-term) | Coverage Term |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Coverage](../coverage/coverage.md) | has | Coverage Term | 1:M | [insurance](../../../../industry-patterns/insurance.md) |

## Integrity rules

1. A per-occurrence limit caps the indemnity paid for all [Claim Exposures](../loss-event/claim-exposure.md) of one Loss Event under the Coverage; a per-person limit caps each claimant within it.
2. An aggregate limit is reduced by every indemnity payment charged to the Coverage during the term; once exhausted, no further indemnity is payable under it and, where the form says so, the duty to defend ends.
3. A deductible is applied once per its basis (once per occurrence for a per-occurrence deductible) across all exposures of the Coverage, and before the limit unless the form states otherwise.
4. A limit below the jurisdiction's required minimum for a [Coverage Definition](../insurance-product/coverage-definition.md) marked compulsory (for example motor liability financial-responsibility limits) is refused.
