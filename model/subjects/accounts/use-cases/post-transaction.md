---
type: use-case
title: "Post Transaction"
description: "Book a Financial Transaction on an Account with its booking and value dates and its balanced Journal Entry."
tags: [financial-services, canonical-model, use-case]
---

# Post Transaction

## Goal

Book a movement on a customer Account once, on the right business date and value date, with a Journal Entry that balances, so that the Account, the general ledger, and interest are all correct.

## Actors

Posting process (system actor); Operations Specialist for manual and back-valued postings.

## Trigger

An authorized Financial Instruction reaches its effective business date, a card presentment or inbound payment arrives, or a fee, interest, or adjustment is due.

## Preconditions

The Account exists and its status and restrictions allow the movement. The Product Version's posting rules map the transaction code to Ledger Accounts. The Accounting Period for the business date is open.

## Input

Account; transaction code; amount and currency; direction; transaction time; requested value date; external reference; source Instruction, Authorization, or Clearing Item.

## Context

A salary credit received by instant payment on a Saturday; a transfer instructed at 18:30, after the 17:00 cut-off; a correction of a deposit that should have been credited three days ago (back-valued).

## Flow

1. Validate the instruction and set its effective business date from the cut-off and the calendar: [Financial Instruction.validate](../financial-instruction/financial-instruction.md#operations); [Business Day Calendar.adjust-date](../financial-institution/business-day-calendar.md#operations). Enforces Financial Instruction rules 2–3 and Business Day Calendar rule 3.
2. Authorize a debit against status, authority, limits, and available balance: [Transaction Authorization.decide](../../finance/payment/transaction-authorization.md#operations); [Limit.check](../financial-agreement/limit.md#operations). Enforces [Account](../financial-agreement/account.md) rule 3, [Mandate](../financial-agreement/mandate.md) rule 1, Limit rule 1, Balance rule 6.
3. Check the external reference for duplicates and book the transaction with booking date = business date and its value date: [Financial Transaction.book](../financial-instruction/financial-transaction.md#operations). Enforces [Financial Transaction](../financial-instruction/financial-transaction.md) rules 3 and 5.
4. Generate and post the Journal Entry by the posting rules: [Journal Entry.post](../../accounting/journal-entry/journal-entry.md#operations). Enforces Journal Entry rules 1, 2, 4, 6 and Financial Transaction rule 2.
5. Capture any hold the transaction reserved for: [Hold.capture](../financial-agreement/hold.md#operations).
6. Mark the instruction executed: [Financial Instruction.execute](../financial-instruction/financial-instruction.md#operations). Ledger and available balances are recalculated ([Balance](../financial-agreement/balance.md) rule 1).
7. If the value date is earlier than the booking date, recalculate interest from the value date and post the difference: [Interest Accrual.adjust](../financial-instruction/interest-accrual.md#operations). Enforces Interest Accrual rule 5 and Balance rule 4.
8. At end of day, post the day's batches with their control totals: [Posting Batch.post](../../accounting/journal-entry/posting-batch.md#operations). Enforces Posting Batch rules 1–3.

## Alternatives / Conditions

1. **Received after cut-off or on a non-business day** (step 1): the effective date is the next business day; the received time is kept.
2. **Duplicate reference** (step 3): refused; the original's outcome is returned to the source.
3. **Back-value beyond the product's limit** (step 3): needs approval by an Operations Specialist with the authority before booking.
4. **Accounting date in a closed period** (step 4): the entry posts to the open period with its original value date (Journal Entry rule 4).
5. **Posting rules do not balance** (step 4): the transaction is not booked; in a batch it is rejected or posted to suspense per the batch type, and must be cleared within the suspense period.
6. **Wrong posting found later**: never edited; reverse it ([Financial Transaction.reverse](../financial-instruction/financial-transaction.md#operations), [Journal Entry.reverse](../../accounting/journal-entry/journal-entry.md#operations)) and book the correct transaction.

## Outcome

The transaction is booked once, on the right dates, with balanced accounting, and balances and interest reflect it.

## Output

Transaction reference; booking date; value date; journal entry reference; new ledger and available balances.

## Postconditions

The customer Account's end-of-day balance proves against its control Ledger Account (Balance rule 5). The transaction is customer-initiated or not, as its code says, for dormancy.

## Related Use Cases

[Place or Release Hold](place-or-release-hold.md); [Accrue and Capitalize Interest](accrue-and-capitalize-interest.md); [Reconcile Account](reconcile-account.md).

## Invoked Entity Operations

[Financial Instruction.validate](../financial-instruction/financial-instruction.md#operations); [Financial Instruction.execute](../financial-instruction/financial-instruction.md#operations); [Business Day Calendar.adjust-date](../financial-institution/business-day-calendar.md#operations); [Transaction Authorization.decide](../../finance/payment/transaction-authorization.md#operations); [Limit.check](../financial-agreement/limit.md#operations); [Financial Transaction.book](../financial-instruction/financial-transaction.md#operations); [Financial Transaction.reverse](../financial-instruction/financial-transaction.md#operations); [Journal Entry.post](../../accounting/journal-entry/journal-entry.md#operations); [Journal Entry.reverse](../../accounting/journal-entry/journal-entry.md#operations); [Hold.capture](../financial-agreement/hold.md#operations); [Interest Accrual.adjust](../financial-instruction/interest-accrual.md#operations); [Posting Batch.post](../../accounting/journal-entry/posting-batch.md#operations)
