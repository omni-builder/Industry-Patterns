---
type: use-case
title: "Apply Loan Payment"
description: "Apply a borrower's payment to a Loan through its payment waterfall and update delinquency."
tags: [financial-services, canonical-model, use-case]
---

# Apply Loan Payment

## Goal

Apply each payment a borrower makes to the right installments and components (fees, interest, principal, escrow) in the agreement's waterfall order, and keep the loan's days past due, delinquency, and accrual status correct.

## Actors

Borrower; Loan Servicer; payment processing (system actor).

## Trigger

A payment for a Loan is received: an automatic debit, a transfer, a cheque, or a payoff.

## Preconditions

The Loan is Active, Delinquent, Non-accrual, or Charged Off, with an active Repayment Schedule and a stated payment waterfall.

## Input

Loan; payment amount and currency; received date; value date; payment source; any borrower instruction (for example "apply to principal").

## Context

A personal loan with a monthly installment of 412.50 (fees 0, interest 87.20, principal 325.30). The March installment is 31 days past due, a 25.00 late fee was assessed on it after the 15-day grace, and April's installment falls due today; the borrower pays 850.00.

## Flow

1. Book the incoming payment on its value date: [Financial Transaction.book](../financial-instruction/financial-transaction.md#operations).
2. Identify the unpaid Scheduled Payments, oldest first, and the components due on each.
3. Apply the payment by the waterfall: fees and charges due, then interest due, then principal due, installment by installment: [Loan.apply-payment](../credit-facility/loan.md#operations); [Scheduled Payment.record-payment](../credit-facility/scheduled-payment.md#operations). Each application is a [Loan Payment Application](../../finance/payment/payment-allocation.md). Enforces [Loan](../credit-facility/loan.md) rule 1 and [Scheduled Payment](../credit-facility/scheduled-payment.md) rules 1 and 3.
4. Apply any remainder to the next installment, to principal prepayment, or to unapplied funds, as the agreement or the borrower's permitted instruction says (Loan rule 1).
5. Recalculate days past due from the oldest installment still unpaid: [Loan.age-delinquency](../credit-facility/loan.md#operations). Enforces Loan rule 2. In the example, 850.00 pays the late fee 25.00 and March and April in full (825.00), leaving 0.00; the loan is cured and returns to Active.
6. If a principal prepayment changes the remaining installments, recast the schedule as a new version: [Repayment Schedule.recast](../credit-facility/repayment-schedule.md#operations). Enforces Repayment Schedule rules 1 and 4.

## Alternatives / Conditions

1. **Partial payment below tolerance** (step 3): applied by the waterfall, but the installment stays Past Due and days past due keep counting (Loan rule 2).
2. **Loan on non-accrual** (step 3): payments reduce principal, or are recognized as interest on a cash basis, per policy (Loan rule 4); after sustained performance, [Loan.return-to-accrual](../credit-facility/loan.md#operations).
3. **Loan charged off**: the payment is recorded as a recovery, not as principal or interest income: [Loan.record-recovery](../credit-facility/loan.md#operations) (Loan rule 5).
4. **Payment returned unpaid** (cheque or debit returned): reverse the payment and every application made from it, and restore the installments and days past due as they were: [Financial Transaction.reverse](../financial-instruction/financial-transaction.md#operations).
5. **Payoff**: the amount meets a valid [Payoff Quote](../credit-facility/payoff-quote.md) for the received date: [Payoff Quote.honor](../credit-facility/payoff-quote.md#operations); [Loan.pay-off](../credit-facility/loan.md#operations). Enforces Payoff Quote rules 1–2 and Loan rule 7.
6. **Installment still unpaid at the end of the grace period** (no payment arrives): [Loan.assess-late-fee](../credit-facility/loan.md#operations) once for that installment (Loan rule 3); at 90 days past due, [Loan.place-on-non-accrual](../credit-facility/loan.md#operations); at the charge-off threshold, [Loan.charge-off](../credit-facility/loan.md#operations).

## Outcome

The payment is fully applied by the waterfall, and the loan's balances, installment statuses, days past due, and accrual status are current.

## Output

Application breakdown per installment and component; new outstanding principal; days past due; delinquency bucket.

## Postconditions

Every component of every installment is satisfied at most once; the sum of applications equals the payment.

## Related Use Cases

[Accrue and Capitalize Interest](accrue-and-capitalize-interest.md); [Post Transaction](post-transaction.md).

## Invoked Entity Operations

[Financial Transaction.book](../financial-instruction/financial-transaction.md#operations); [Financial Transaction.reverse](../financial-instruction/financial-transaction.md#operations); [Loan.apply-payment](../credit-facility/loan.md#operations); [Loan.age-delinquency](../credit-facility/loan.md#operations); [Loan.assess-late-fee](../credit-facility/loan.md#operations); [Loan.place-on-non-accrual](../credit-facility/loan.md#operations); [Loan.return-to-accrual](../credit-facility/loan.md#operations); [Loan.charge-off](../credit-facility/loan.md#operations); [Loan.record-recovery](../credit-facility/loan.md#operations); [Loan.pay-off](../credit-facility/loan.md#operations); [Scheduled Payment.record-payment](../credit-facility/scheduled-payment.md#operations); [Repayment Schedule.recast](../credit-facility/repayment-schedule.md#operations); [Payoff Quote.honor](../credit-facility/payoff-quote.md#operations)
