---
type: entity
title: "Interest Accrual"
---

# Interest Accrual

Subject: [Financial Accounts](../README.md). ABE: [Financial Instruction](README.md).

## Definition and detail

Interest earned or charged over a defined period before or at posting.

Logical attributes: Accrual Identifier; Accrual Type (credit interest, debit interest, penalty interest, commitment fee); Account; Start Date; End Date; Rate; Rate Type (fixed or variable); Index; Margin; Floor; Cap; Day-Count Convention; Balance Basis; Principal Amount; Accrued Amount; Rounding Rule; Currency; Disposition (paid, capitalized, billed, reversed); Accrual Status (accruing or non-accrual); Posting Status.

**Day-count conventions** decide how many days of interest a period earns and over what year length. For 100,000 at 6% for a 31-day month:

- *Actual/365 (Fixed)*: actual days over 365 → 509.59.
- *Actual/360*: actual days over 360, common for money-market and commercial loans → 516.67.
- *30/360*: every month counts as 30 days, common for bonds and many mortgages → 500.00.
- *Actual/Actual*: actual days over the actual days in the year or coupon period.

**Accrual, payment, and capitalization** are different events. Accrual recognizes interest as it is earned, day by day, as accrued interest in the ledger. Payment settles it: credited to a deposit account, or billed on a loan's [Scheduled Payment](../credit-facility/scheduled-payment.md) and collected. Capitalization adds unpaid interest to principal, so that it earns interest itself (compounding on a savings account, or unpaid interest added at the end of a loan deferment).

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#interest-accrual) | Interest Accrual |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Account](../financial-agreement/account.md) | accrues | Interest Accrual | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |

## Lifecycle

- **Accruing → Posted**: on the interest posting date the accrued amount is paid to the account, billed, or charged.
- **Accruing → Capitalized**: on a capitalization date the Agreement allows, the accrued amount is added to principal.
- **Accruing → Non-accrual**: a loan is placed on non-accrual ([Loan](../credit-facility/loan.md)); accrual stops and accrued but unpaid interest is reversed from income.
- **Posted → Adjusted**: a back-valued transaction or rate correction changes the amount; the difference is posted as an interest adjustment.

## Operations

- accrue
- post
- capitalize
- reverse
- adjust

## Integrity rules

1. Interest accrues daily on the end-of-day value-dated [Balance](../financial-agreement/balance.md), using the product's day-count convention and the rate in force on that day; a rate change takes effect from its effective date, not from when it was entered.
2. Daily accruals are carried at a higher precision than the currency (for example six decimal places) and rounded only when posted, by the rounding rule in the Pricing Plan (for example half-up to the currency's minor unit).
3. A variable rate is the index value on the reset date plus the margin, bounded by any floor and cap, and reset on the dates the agreement states; the index value and its source are recorded.
4. Interest is capitalized only on the dates and conditions the agreement allows. Once capitalized it is principal and no longer accrued interest.
5. A transaction with a value date in the past causes the accrual to be recalculated from that value date; the difference is posted in the current open accounting period.
6. Tiered pricing states whether the whole balance earns the rate of the tier it reaches, or each band of the balance earns its own band's rate.
