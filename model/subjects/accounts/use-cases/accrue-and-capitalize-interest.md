---
type: use-case
title: "Accrue and Capitalize Interest"
description: "Accrue interest daily on Accounts and pay, bill, or capitalize it on its posting date."
tags: [financial-services, canonical-model, use-case]
---

# Accrue and Capitalize Interest

## Goal

Accrue each Account's interest every day by its product's rate, day-count convention, and balance basis, and pay, bill, or capitalize it on the dates its agreement sets, with the amounts reproducible to the cent.

## Actors

End-of-day process (system actor); Operations Specialist for rate corrections.

## Trigger

End-of-day processing for a business date; an interest posting or capitalization date is reached.

## Preconditions

The Account's Product Version and Pricing Plan state the rate or index and margin, tiers, day-count convention, rounding rule, and posting and capitalization frequency. The value-dated balance for the day is final.

## Input

Account; end-of-day value-dated balance; rate in force (index value on the last reset date, margin, floor, cap); day-count convention; calendar days in the period.

## Context

A savings account paying 3.00% on Actual/365, credited and compounded monthly. A commercial loan at a daily-reset index plus 2.25% on Actual/360, billed monthly. A 31-day month on a balance of 100,000 at 6%: 509.59 on Actual/365, 516.67 on Actual/360, 500.00 on 30/360.

## Flow

1. For each Account accruing interest, take the end-of-day value-dated balance and the rate in force on that day (index plus margin within floor and cap for a variable rate): Interest Accrual rules 1 and 3; [Balance](../financial-agreement/balance.md) rule 4.
2. Accrue the day's interest by the day-count convention, at six-decimal precision, including non-business days: [Interest Accrual.accrue](../financial-instruction/interest-accrual.md#operations). Enforces Interest Accrual rules 1, 2, 6 and Business Day Calendar rule 4.
3. Post the day's accrual to the accrued interest Ledger Accounts: [Journal Entry.post](../../accounting/journal-entry/journal-entry.md#operations).
4. On the interest posting date, round the period's accrued total by the rounding rule and pay it: credit a deposit account, or bill it on the loan's next installment: [Interest Accrual.post](../financial-instruction/interest-accrual.md#operations); [Financial Transaction.book](../financial-instruction/financial-transaction.md#operations).
5. On a capitalization date the agreement allows, add the unpaid accrued interest to principal: [Interest Accrual.capitalize](../financial-instruction/interest-accrual.md#operations). Enforces Interest Accrual rule 4.
6. Show the interest paid or charged, and the rate, on the next statement ([Statement.generate](../financial-agreement/statement.md#operations)).

## Alternatives / Conditions

1. **Back-valued transaction** arrives after the accrual for its value date: recalculate from the value date and post the difference in the current period: [Interest Accrual.adjust](../financial-instruction/interest-accrual.md#operations) (rule 5).
2. **Rate entered late** with an earlier effective date: recalculate from the effective date and adjust as in alternative 1.
3. **Loan on non-accrual**: no accrual to income from the non-accrual date; previously accrued unpaid interest is reversed: [Interest Accrual.reverse](../financial-instruction/interest-accrual.md#operations); [Loan](../credit-facility/loan.md) rule 4.
4. **Account closes mid-period**: accrue to the closing date and post before closure ([Account](../financial-agreement/account.md) rule 6).
5. **Negative or zero balance on a deposit account**: no credit interest accrues; debit (overdraft) interest accrues at the overdraft rate if the product has one.

## Outcome

Interest is accrued every day and paid, billed, or capitalized on schedule; every amount can be recomputed from balance, rate, and convention.

## Output

Daily accrual amounts; posted interest transactions; capitalized amounts; statement interest lines.

## Postconditions

The accrued interest Ledger Account equals the sum of unposted accruals on the Accounts.

## Related Use Cases

[Post Transaction](post-transaction.md); [Apply Loan Payment](apply-loan-payment.md).

## Invoked Entity Operations

[Interest Accrual.accrue](../financial-instruction/interest-accrual.md#operations); [Interest Accrual.post](../financial-instruction/interest-accrual.md#operations); [Interest Accrual.capitalize](../financial-instruction/interest-accrual.md#operations); [Interest Accrual.adjust](../financial-instruction/interest-accrual.md#operations); [Interest Accrual.reverse](../financial-instruction/interest-accrual.md#operations); [Journal Entry.post](../../accounting/journal-entry/journal-entry.md#operations); [Financial Transaction.book](../financial-instruction/financial-transaction.md#operations); [Statement.generate](../financial-agreement/statement.md#operations)
