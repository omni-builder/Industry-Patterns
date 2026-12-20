---
type: entity
title: "Reserve Transaction"
---

# Reserve Transaction

Subject: [Insurance Coverage and Claims](../README.md). ABE: [Loss Event](README.md).

## Definition and detail

One dated change to a [Reserve](reserve.md): its establishment, an increase or decrease on re-evaluation, the erosion caused by a claim payment or its reversal, closure, or reopening, with the amount, the reason and who authorized it. The sequence of Reserve Transactions is the reserve's history and the source of incurred-loss reporting.

Logical attributes: Reserve Transaction Identifier; Reserve; Transaction Type (establish, increase, decrease, payment erosion, erosion reversal, close, reopen); Change Amount; Resulting Outstanding; Claim Payment Reference (erosion and reversal only); Reason; Rationale; Entered By; Approved By; Transaction Date; Accounting Period; Status.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#reserve-transaction) | Reserve Transaction |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Reserve](reserve.md) | changes through | Reserve Transaction | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| [Claim Payment](../../finance/payment/disbursement.md) | draws down through | Reserve Transaction | 1:M | [insurance](../../../../industry-patterns/insurance.md) |

## Lifecycle

- **Pending Approval**: entered above the requester's authority; the reserve is unchanged.
- **Pending Approval → Approved**: approved by someone whose authority covers it; the change takes effect.
- **Pending Approval → Rejected**: refused with a reason. Terminal; the reserve is unchanged.
- **Approved**: within the requester's authority, a transaction is approved when entered. It is never altered afterwards; a correction is a new transaction.

## Operations

- record
- approve
- reject
- reverse

## Integrity rules

1. Resulting Outstanding equals the prior outstanding plus Change Amount and is never negative.
2. An approved Reserve Transaction is never edited or deleted; a correction is an opposite transaction with its own reason.
3. It is booked in the accounting period open on the transaction date.
4. A payment erosion references exactly one [Claim Payment](../../finance/payment/disbursement.md) line charged to the same [Claim Exposure](claim-exposure.md) and cost category. Voiding or stopping that payment posts an erosion reversal that restores outstanding, reopening the reserve if it was closed.
5. Approval is needed when the exposure's Incurred for the cost category after the change exceeds the requester's reserve [Authority Limit](authority-limit.md). The approver's limit must cover it, and no one approves their own transaction.
