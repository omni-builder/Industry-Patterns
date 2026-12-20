---
type: entity
title: "Reserve"
---

# Reserve

Subject: [Insurance Coverage and Claims](../README.md). ABE: [Loss Event](README.md).

## Definition and detail

The Insurer's running estimate of what it will still pay on one [Claim Exposure](claim-exposure.md) for one cost category: the case reserve. It is a balance, not a document: it is set and changed only by [Reserve Transactions](reserve-transaction.md), and payments draw it down. Bulk reserves for claims incurred but not reported are set by actuaries by line and accident year, not per claim, and are outside this concept.

Cost categories:

- **Loss** (indemnity): what is owed to or for the claimant under the coverage.
- **Expense**: the cost of handling the claim. US statutory reporting splits it into Defense and Cost Containment (roughly the older allocated loss adjustment expense, ALAE: defense counsel, experts, litigation costs) and Adjusting and Other (roughly unallocated expense, ULAE: independent adjusters, appraisers, other handling cost).

Logical attributes: Reserve Identifier; Claim Exposure; Cost Category; Cost Type (finer breakdown where used: medical, rental, defense counsel); Currency; Outstanding Amount; Paid to Date; Recovered to Date; Incurred (derived); Net Incurred (derived); Reserve Status; Last Changed Date.

Derived amounts: **Incurred = Paid to Date + Outstanding**; **Net Incurred = Incurred − Recovered to Date**. Outstanding is therefore always Incurred minus Paid.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#reserve) | Reserve |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Claim Exposure](claim-exposure.md) | has | Reserve | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| Reserve | changes through | [Reserve Transaction](reserve-transaction.md) | 1:M | [insurance](../../../../industry-patterns/insurance.md) |

## Lifecycle

- **Open**: established by its first Reserve Transaction.
- **Open → Closed**: outstanding is set to zero when the exposure closes or the final payment is issued.
- **Closed → Open (reopened)**: a reopen Reserve Transaction sets a new outstanding amount when the exposure is reopened.

## Operations

- establish
- change
- erode
- close
- reopen

## Integrity rules

1. There is one Reserve per [Claim Exposure](claim-exposure.md) and cost category (and cost type where the business uses them).
2. Outstanding, Paid to Date and Recovered to Date change only through [Reserve Transactions](reserve-transaction.md) and recovery receipts; they are never edited.
3. Outstanding is never negative. A payment erodes outstanding by its amount. A payment larger than outstanding is refused until the reserve is increased; where the business allows automatic adjustment, the increase is recorded as its own Reserve Transaction, within the payer's reserve authority. A payment marked final sets outstanding to zero.
4. Recoveries never erode outstanding and never offset a payment. A receipt from salvage, subrogation or a deductible increases Recovered to Date and reduces Net Incurred only.
5. A change that takes the exposure's Incurred for the cost category above the requester's reserve [Authority Limit](authority-limit.md) does not take effect until someone whose limit covers it approves it.
6. Every change records a reason (new information, re-evaluation, settlement, judgment, payment, closure). A change larger than the business's threshold (for example 25% or a fixed amount) also records a written rationale.
7. A Reserve cannot be closed while a payment charged to it is approved but not issued.
8. Reserves are reported by accident year (from the loss date) and annual statement line of the exposure; these feed loss development (US Schedule P).
