---
type: use-case
title: "Reconcile Account"
description: "Reconcile an account against an independent record by ordered match rules and tolerances, and resolve the breaks."
tags: [financial-services, canonical-model, use-case]
---

# Reconcile Account

## Goal

Prove that an account the institution keeps agrees with an independent record (a correspondent's statement, a scheme settlement report, or the general-ledger control account) and that every difference is explained, assigned, and resolved.

## Actors

Reconciler; Reconciliation Reviewer (certifies); Operations Specialist (resolves breaks).

## Trigger

The business date closes, or the counterparty's statement or settlement report arrives.

## Preconditions

Both sources are complete for the as-of date. The reconciliation type has its match rules, tolerances, and certification due time.

## Input

Source A (the institution's transactions on a nostro account, or customer Account balances for a product); Source B (the correspondent's statement, the scheme's cleared items and settlement, or the control Ledger Account balance); match rule set; open exceptions from earlier reconciliations.

## Context

A nostro account in a foreign currency held with a correspondent: the bank's own record shows 1,284 entries for the day; the correspondent's statement shows 1,279 and a closing balance 4,210.55 higher than the bank's.

## Flow

1. Start the reconciliation for the account and as-of date with both sources and their balances: [Reconciliation.start](../../finance/payment/reconciliation.md#operations).
2. Run the match rules in order: exact reference and amount; then amount within the declared tolerance and value date within ±2 business days; then one-to-many groupings: [Reconciliation.match](../../finance/payment/reconciliation.md#operations). Enforces [Reconciliation](../../finance/payment/reconciliation.md) rules 1–2.
3. Record each unmatched item as an Exception, assigned to a resolver with its amount and age: [Reconciliation.record-exception](../../finance/payment/reconciliation.md#operations).
4. Resolve exceptions: post a missing entry ([Financial Transaction.book](../financial-instruction/financial-transaction.md#operations)), reverse a duplicate ([Financial Transaction.reverse](../financial-instruction/financial-transaction.md#operations)), or ask the counterparty to correct its side; manual matches record who and why (rule 3).
5. Complete the reconciliation when Source A balance minus Source B balance equals the net of the open exceptions: [Reconciliation.complete](../../finance/payment/reconciliation.md#operations). Enforces rule 4.
6. A reviewer other than the preparer certifies it by the due time: [Reconciliation.certify](../../finance/payment/reconciliation.md#operations). Enforces rule 5.

## Alternatives / Conditions

1. **Difference within tolerance but not zero** (step 2): matched by the tolerance rule; the difference is recorded and written off only within the write-off authority.
2. **Break older than the escalation limit** (for example 30 days on a nostro): escalate to the operations manager and report it in the aging; a break on a customer-balance control account is also reported to finance.
3. **Reconciliation does not prove** (step 5): it cannot be completed; the unexplained difference is investigated before anything else that day for that account.
4. **Subledger-to-general-ledger reconciliation**: Source A is the sum of the product's customer Account balances, Source B the control Ledger Account ([Ledger Account](../../accounting/ledger-account/ledger-account.md) rule 3); a difference usually means a posting rule or a suspense item, and is cleared through a journal entry ([Journal Entry.post](../../accounting/journal-entry/journal-entry.md#operations)).
5. **Scheme settlement reconciliation**: Source A is the cleared items, Source B the scheme's settlement report; an item not settled stays an exception until its [Settlement](../../finance/payment/settlement.md) is final ([Settlement.confirm](../../finance/payment/settlement.md#operations)).
6. **Period end**: every reconciliation of the period is certified before the Accounting Period closes ([Accounting Period.close](../../accounting/journal-entry/accounting-period.md#operations), rule 3).

## Outcome

The account is proven against the independent record, with every difference explained and assigned.

## Output

Matched counts by rule; exceptions with amount, age, and owner; certified reconciliation.

## Postconditions

Open exceptions carry into the next reconciliation with their original dates, so that their age keeps counting.

## Related Use Cases

[Post Transaction](post-transaction.md).

## Invoked Entity Operations

[Reconciliation.start](../../finance/payment/reconciliation.md#operations); [Reconciliation.match](../../finance/payment/reconciliation.md#operations); [Reconciliation.record-exception](../../finance/payment/reconciliation.md#operations); [Reconciliation.complete](../../finance/payment/reconciliation.md#operations); [Reconciliation.certify](../../finance/payment/reconciliation.md#operations); [Financial Transaction.book](../financial-instruction/financial-transaction.md#operations); [Financial Transaction.reverse](../financial-instruction/financial-transaction.md#operations); [Journal Entry.post](../../accounting/journal-entry/journal-entry.md#operations); [Settlement.confirm](../../finance/payment/settlement.md#operations); [Accounting Period.close](../../accounting/journal-entry/accounting-period.md#operations)
