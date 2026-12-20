---
type: entity
title: "Payment Arrangement"
---

# Payment Arrangement

Subject: [Billing and Payments](../README.md). ABE: [Collection Case](README.md).

## Definition and detail

An agreement with a debtor to pay an overdue or large balance by a promised date or in installments, under which collection steps are held as long as each installment is paid on time.

Logical attributes: Arrangement Identifier; Debtor Account; Collection Case; Arranged Amount; Currency; Down Payment; Number of Installments; Installment Schedule (Due Date; Amount; Paid Amount; Status); Grace Days; Agreed Date; Agreed By; Arrangement Status; Broken Date; Completed Date.

### In industries

- **Payment Arrangement** (Telecommunications): agreed by a Collections Agent, usually for at most three monthly installments with the first within 7 days; current charges billed after the arrangement are due normally and are not part of it, and service barred for the debt is lifted when the arrangement is agreed if the policy says so.
- **Payment Plan** (Health Care): monthly installments for a patient-responsibility balance on a Patient Account, often interest-free, with a minimum monthly amount; statements continue to show the plan balance and the next installment.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#payment-arrangement) | Payment Arrangement |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Dunning Treatment](collection-case.md) | may agree | Payment Arrangement | 1:0..M | [telecommunications](../../../../industry-patterns/telecommunications.md) |

## Lifecycle

- **Proposed → Active**: the debtor accepts the terms and, where required, pays the down payment; the Collection Case goes On Hold.
- **Active → Completed**: the last installment is paid; the arranged amount is settled. Terminal.
- **Active → Broken**: an installment is unpaid at the end of its grace days; the Collection Case resumes at the step it had reached. Terminal.
- **Proposed or Active → Cancelled**: the debtor pays the whole arranged amount early, or the arrangement is withdrawn before it starts. Terminal.

## Operations

- propose
- agree
- record-installment-payment
- break
- complete
- cancel

## Integrity rules

1. The installments add up to the arranged amount, and the arranged amount never exceeds the collectable balance on the day it is agreed.
2. While the arrangement is Active and every installment due has been paid within its grace days, no collection step is applied for the arranged amount.
3. An installment unpaid after its grace days breaks the arrangement; it is not silently rescheduled. A new arrangement for the same debt needs approval, and the policy limits how many may be agreed in 12 months (default 2).
4. Charges billed after the arrangement is agreed are not part of it; if they become overdue they are pursued normally.
5. Payments received while the arrangement is Active are applied to the installment due first, then as the debtor instructs.
