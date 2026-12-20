---
type: entity
title: "Premium Transaction"
---

# Premium Transaction

Subject: [Insurance Coverage and Claims](../README.md). ABE: [Premium](README.md).

## Definition and detail

The financial record of one change in written premium, taxes and fees for one Coverage, caused by an issued [Policy Transaction](../policy/policy-transaction.md) and booked in one accounting period. It is what the premium ledger, the producer's commission and statistical reporting are built from.

Logical attributes: Premium Transaction Identifier; Policy Transaction; Coverage; Transaction Type (new business, change, renewal, cancellation return, reinstatement, audit, reversal); Written Premium Change; Tax Amount; Fee Amount; Commission Amount; Transaction Effective Date; Accounting Period; Booked Date; Statistical Codes (jurisdiction, annual statement line, coverage code, class code, territory); Status.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#premium-transaction) | Premium Transaction |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Policy Transaction](../policy/policy-transaction.md) | produces | Premium Transaction | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| Premium Transaction | changes | [Premium](premium.md) | M:1 | [insurance](../../../../industry-patterns/insurance.md) |

## Lifecycle

- **Posted**: booked when its Policy Transaction is issued.
- **Posted → Reversed**: an equal and opposite Premium Transaction is posted when the Policy Transaction is reversed. Terminal.

## Operations

- post
- reverse

## Integrity rules

1. Each Premium Transaction traces to exactly one issued [Policy Transaction](../policy/policy-transaction.md); the Premium Transactions of that Policy Transaction add up to its Written Premium Change.
2. It is booked in the accounting period open on the processed date; no Premium Transaction is posted to a closed accounting period.
3. It carries the statistical codes of the [Coverage](../coverage/coverage.md) it changes; a Premium Transaction without a valid annual statement line and jurisdiction is refused.
4. Commission is computed on written premium change, excluding taxes and fees, at the commission rate in the producer's agreement on the transaction effective date; return premium produces returned commission.
