---
type: entity
title: "Cession"
---

# Cession

Subject: [Insurance Coverage and Claims](../README.md). ABE: [Reinsurance Contract](README.md).

## Definition and detail

The portion of a Policy, Coverage, premium, reserve, or loss allocated to reinsurance.

Logical attributes: Cession Identifier; Cession Type; Ceded Percentage; Ceded Premium; Ceded Reserve; Ceded Loss; Effective Date.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#cession) | Cession |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Policy](../policy/policy.md) | allocates through | Cession | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| [Reinsurance Coverage](reinsurance-coverage.md) | receives | Cession | 1:M | [insurance](../../../../industry-patterns/insurance.md) |

## Integrity rules

1. A Cession applies the share and retention of the [Reinsurance Coverage](reinsurance-coverage.md) in force under the contract’s attachment basis: on a risks-attaching contract, the one in force on the policy’s effective date; on a losses-occurring contract, the one in force on the loss date.
2. Ceded premium and ceded loss follow the same share; a change to the gross premium or reserve recalculates the ceded amounts in the same accounting period.
3. Facultative cessions are recorded per Policy or Coverage with the reinsurer’s certificate; treaty cessions follow the treaty’s terms automatically for every eligible policy.
