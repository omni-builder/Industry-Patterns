---
type: entity
title: "Policy Transaction"
---

# Policy Transaction

Subject: [Insurance Coverage and Claims](../README.md). ABE: [Policy](README.md).

## Definition and detail

A dated change to a [Policy](policy.md) that produces a new version of it from the transaction's effective date, together with the premium change that results. It carries three different dates: the date the change takes effect, the date it was processed, and the accounting period in which its premium is booked.

Logical attributes: Policy Transaction Identifier; Transaction Type; Transaction Status; Policy Period; Transaction Effective Date; Requested Date; Processed Date; Accounting Period (book date); Reason; Written Premium Change; Out-of-Sequence Indicator; Cancellation Basis (cancellations only); Prior Policy Version; Resulting Policy Version; Reversed Transaction (reversals only).

Types: new business (issue), policy change (midterm endorsement), renewal, cancellation, reinstatement, rewrite, non-renewal, premium audit, and reversal.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#policy-transaction) | Policy Transaction |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Policy](policy.md) | changes through | Policy Transaction | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| Policy Transaction | may create | [Endorsement](endorsement.md) | 1:0..M | [insurance](../../../../industry-patterns/insurance.md) |
| Policy Transaction | applies to | [Policy Period](policy-period.md) | M:1 | [insurance](../../../../industry-patterns/insurance.md) |
| Policy Transaction | produces | [Premium Transaction](../premium/premium-transaction.md) | 1:M | [insurance](../../../../industry-patterns/insurance.md) |

## Lifecycle

- **Draft → Quoted**: the change is entered and rated; the premium change is shown before commitment.
- **Quoted → Issued**: the change is bound and issued; it becomes part of the Policy's history and its premium is booked.
- **Draft or Quoted → Withdrawn**: the change is abandoned. Terminal; nothing is booked.
- **Issued → Reversed**: a reversal transaction cancels its effect. The original stays in the history. Terminal.

## Operations

- rate
- bind
- issue
- withdraw
- reverse
- reapply

## Integrity rules

1. The effective date must lie within the transaction's [Policy Period](policy-period.md) (or equal its cancellation effective date); otherwise the transaction is refused.
2. **Out of sequence.** When a transaction's effective date is earlier than that of an already issued transaction in the same term, every later-effective issued transaction is reapplied on top of it in effective-date order and re-rated. The premium difference of each reapplied transaction is booked in the current accounting period. Where a later transaction conflicts with the new one (it removed the vehicle the new one changes), the new transaction is not issued until a processor resolves the conflict.
3. An issued transaction is never edited. A correction is a reversal, which books the opposite premium in the open accounting period, plus a new transaction.
4. Premium is booked in the accounting period open on the processed date, even when the effective date falls in a closed period.
5. A change effective more than the business's backdating limit before its processed date (commonly 30 days) requires underwriter approval; a backdated coverage increase also requires a signed statement of no known losses since the effective date.
6. Midterm changes are rated with the [Rating Plan](../insurance-product/rating-plan.md) version of the term, not the version current on the processed date. For term-rated coverages, Written Premium Change is the resulting version's annual premium minus the prior version's, times the days remaining in the term divided by the days in the term.
7. A premium audit transaction is issued only after the term has expired or been cancelled. It replaces the estimated exposure (payroll, sales, units) with audited exposure and produces additional or return premium, subject to the policy's minimum premium.
8. A cancellation carries its basis and the return premium computed under the [Policy](policy.md) cancellation rule; a reinstatement reverses that return premium for the reinstated days.
