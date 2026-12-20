---
type: entity
title: "Premium"
---

# Premium

Subject: [Insurance Coverage and Claims](../README.md). ABE: [Premium](README.md).

Specializes: [Charge](../../finance/invoice/charge.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

The amount charged for the risk one [Coverage](../coverage/coverage.md) carries during one [Policy Period](../policy/policy-period.md), and how much of it has been earned. **Written** premium is what the issued transactions of the term have charged; **earned** premium is the part that belongs to the time already elapsed; **unearned** premium is the rest, which is what is returned if the term is cancelled.

Logical attributes: Premium Identifier; Coverage; Policy Period; Premium Basis (flat, or rate per exposure unit); Exposure Basis and Estimated Exposure (auditable coverages); Rate; Written Premium; Earned Premium (as of a date); Unearned Premium (as of a date); Minimum Premium; Minimum Earned Premium; Currency; Rating Plan Version; Calculation Evidence; Annual Statement Line; Jurisdiction.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#premium) | Premium |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Coverage](../coverage/coverage.md) | produces | Premium | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| [Policy Period](../policy/policy-period.md) | accumulates | Premium | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| [Premium Transaction](premium-transaction.md) | changes | Premium | M:1 | [insurance](../../../../industry-patterns/insurance.md) |

## Operations

- calculate
- earn
- compute-return-premium

## Integrity rules

1. Written Premium for a Coverage and term is the sum of the written premium changes of its [Premium Transactions](premium-transaction.md); it is never set directly.
2. Earned premium as of a date is written premium times the days elapsed in the term divided by the days in the term (daily pro rata), unless the product earns on another stated pattern (seasonal, or by exposure for warranty-like products). Unearned premium is written minus earned, and is zero at expiration.
3. Return premium on cancellation is the unearned premium at the cancellation effective date on the [Policy](../policy/policy.md)'s cancellation basis: all of it for flat, all of it for pro rata, less the short-rate penalty for short rate. Premium up to the Minimum Earned Premium is retained.
4. Taxes, surcharges and fees are recorded beside premium, not in it: they are not earned over the term and are returned only as the jurisdiction requires.
5. For auditable coverages the premium charged at inception is a deposit on Estimated Exposure; the final premium is audited exposure times rate, never less than the Minimum Premium.
6. Every premium amount carries the Coverage's Annual Statement Line and jurisdiction, so written, earned and unearned premium can be reported by line and state.
