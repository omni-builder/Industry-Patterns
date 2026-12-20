---
type: entity
title: "Loan"
---

# Loan

Subject: [Financial Accounts](../README.md). ABE: [Credit Facility](README.md).

Specializes: [Account](../financial-agreement/account.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

A funded credit obligation governed by a Financial Agreement or Credit Facility.

Logical attributes: Loan Identifier; Loan Type; Loan Status; Original Principal; Outstanding Principal; Accrued Interest; Fees Due; Past-Due Amount; Days Past Due; Delinquency Bucket; Accrual Status; Currency; Disbursement Date; Maturity Date; Next Due Date; Interest Method (simple daily, precomputed); Day-Count Convention; Payment Waterfall; Grace Period; Charge-off Date; Charged-off Amount; Recovered Amount.

A loan is serviced as an Account: it has balances, transactions, statements, and interest accruals. What it adds is the **servicing cycle**: payments are applied by the waterfall, unpaid installments age into **delinquency buckets** by days past due (current, 1–29, 30–59, 60–89, 90–119, 120 and over), and seriously delinquent loans stop accruing interest and are eventually **charged off**, with later collections recorded as **recoveries**.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#loan) | Loan |
| [BIAN 14.0.0](../../../../references/bian-14.0.0/README.md) service domain | Loan; Consumer Loan; Mortgage Loan; Corporate Loan; Delinquent Account Handling; Collections |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Credit Facility](credit-facility.md) | governs | Loan | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| Loan | has | [Repayment Schedule](repayment-schedule.md) | 1:M versions | [financial-services](../../../../industry-patterns/financial-services.md) |
| Loan | is secured by | [Collateral](collateral.md) | M:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| Loan | has | [Payoff Quote](payoff-quote.md) | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |

## Lifecycle

- **Approved → Active**: the principal is disbursed, in full or in a first draw, and the first [Repayment Schedule](repayment-schedule.md) version takes effect.
- **Active → Delinquent**: a [Scheduled Payment](scheduled-payment.md) is not fully paid by its due date. **Delinquent → Active**: every past-due amount is paid (the loan is cured).
- **Delinquent → Non-accrual**: the loan reaches 90 days past due, or full collection is in doubt; interest accrual stops.
- **Non-accrual → Active**: the borrower has resumed contractual payments for a sustained period (commonly six consecutive months) and full repayment is expected.
- **Delinquent or Non-accrual → Charged Off**: the loss is recognized; collection may continue.
- **Active → Modified → Active**: the terms change (rate, term, payment amount, forbearance) and a new schedule version applies.
- **Active or Delinquent → Paid Off**: the payoff amount is received. Terminal.
- **Charged Off → Closed**: collection ends, or the debt is sold or settled. Terminal.

## Operations

- disburse
- apply-payment
- assess-late-fee
- age-delinquency
- place-on-non-accrual
- return-to-accrual
- modify
- charge-off
- record-recovery
- pay-off

## Integrity rules

1. Each payment is applied in the order the Agreement's payment waterfall states, oldest installment first. The default order is fees and charges due, then interest due, then principal due; any remainder goes to the next installment, to principal prepayment, or to unapplied funds, as the Agreement says. Regulation may override the order (for example, a US credit card applies amounts above the minimum payment to the highest-rate balance first). Each application is a [Loan Payment Application](../../finance/payment/payment-allocation.md).
2. Days past due is the business date minus the due date of the oldest [Scheduled Payment](scheduled-payment.md) not fully paid. A payment short of the installment by more than the Agreement's tolerance does not cure that installment.
3. A late fee is assessed once per late installment, only after the grace period (for example 15 days), and never because an earlier late fee is unpaid.
4. A loan is placed on non-accrual at 90 days past due unless it is well secured and in the process of collection. On entry, accrued but unpaid interest is reversed from income; while on non-accrual, payments reduce principal, or are recognized as interest only on a cash basis, as the institution's policy says.
5. A consumer loan is charged off no later than the regulator's timing (under the US Uniform Retail Credit Classification policy, 120 days past due for closed-end and 180 days for open-end credit), and within the policy's period after notice of bankruptcy, fraud, or death. The charged-off amount and date are recorded; later collections are recoveries and do not restart accrual.
6. A disbursement does not exceed the approved amount or the [Credit Facility](credit-facility.md)'s available amount, and is made only after the conditions precedent (signed documents, perfected [Collateral](collateral.md) liens) are met.
7. A loan is paid off only by an amount at least equal to a valid [Payoff Quote](payoff-quote.md) for the date received; a shortfall leaves the loan open.
