---
type: entity
title: "Scheduled Payment"
---

# Scheduled Payment

Subject: [Financial Accounts](../README.md). ABE: [Credit Facility](README.md).

## Definition and detail

One expected obligation within a Repayment Schedule.

Logical attributes: Scheduled Payment Identifier; Installment Number; Due Date; Principal Due; Interest Due; Fee Due; Escrow Due; Total Due; Amount Paid; Paid Date; Currency; Payment Status; Days Past Due; Grace End Date; Late Fee Assessed.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#scheduled-payment) | Scheduled Payment |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Repayment Schedule](repayment-schedule.md) | contains | Scheduled Payment | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| [Loan Payment Application](../../finance/payment/payment-allocation.md) | settles | Scheduled Payment | M:1 | [financial-services](../../../../industry-patterns/financial-services.md) |

## Lifecycle

- **Future → Due**: it is billed, usually one cycle before the due date.
- **Due → Paid**: every component is satisfied by the due date. Terminal.
- **Due → Partially Paid → Paid**: payments arrive in parts.
- **Due or Partially Paid → Past Due**: the due date passes with an amount unpaid. **Past Due → Paid**: the remainder is paid late. Terminal.
- **Due or Past Due → Waived**: a modification or forgiveness removes it. Terminal.
- **Past Due → Charged Off**: the loan is charged off. Terminal.

## Operations

- bill
- record-payment
- waive

## Integrity rules

1. A scheduled payment is Paid only when its principal, interest, fees, and escrow due are all satisfied, or the shortfall is within the Agreement's tolerance.
2. It is past due from the day after its due date. The grace period delays the late fee, not the count of days past due.
3. Its components are satisfied in the waterfall order of the [Loan](loan.md) (rule 1), and no component is satisfied twice.
