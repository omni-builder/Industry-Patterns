---
type: entity
title: "Policy Period"
---

# Policy Period

Subject: [Insurance Coverage and Claims](../README.md). ABE: [Policy](README.md).

## Definition and detail

One term of a [Policy](policy.md): the bounded period, from its effective date to its expiration date, for which the Policy's coverages and premium are written. Practitioners call it the policy term. It is not a change to the Policy: changes within the term are [Policy Transactions](policy-transaction.md), each with its own effective date.

Logical attributes: Policy Period Identifier; Term Number; Term Effective Date; Term Expiration Date; Effective Time Convention (for example 12:01 a.m. standard time at the named insured's address); Term Length; Period Status; Term Written Premium; Cancellation Effective Date; Cancellation Basis; Prior Term (for a renewal).

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#policy-period) | Policy Period |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Policy](policy.md) | contains | Policy Period | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| [Policy Transaction](policy-transaction.md) | applies to | Policy Period | M:1 | [insurance](../../../../industry-patterns/insurance.md) |
| Policy Period | accumulates | [Premium](../premium/premium.md) | 1:M | [insurance](../../../../industry-patterns/insurance.md) |

## Lifecycle

- **Bound (future)**: a new-business or renewal term is bound before its effective date.
- **Bound → In Force**: the term effective date arrives.
- **In Force → Expired**: the expiration date passes. Terminal.
- **In Force → Cancelled**: the cancellation effective date passes. Terminal unless reinstated.
- **Cancelled → In Force**: reinstated without lapse.

## Integrity rules

1. The terms of one [Policy](policy.md) do not overlap. A renewal term starts on the prior term's expiration date; a gap between terms exists only after a lapse, and losses in the gap are not covered.
2. Every [Policy Transaction](policy-transaction.md) belongs to exactly one term, and its effective date lies on or after the term effective date and before the expiration date (or on the cancellation effective date).
3. A [Coverage](../coverage/coverage.md) of the term cannot be effective outside the term, except an extended reporting period granted on a claims-made coverage.
4. Term Written Premium equals the sum of the written premium changes of the term's issued Policy Transactions.
