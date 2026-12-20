---
type: entity
title: "Reconciliation"
---

# Reconciliation

Subject: [Billing and Payments](../README.md). ABE: [Payment](README.md).

## Definition and detail

A comparison of internal and external records to identify matches, breaks, and required corrections.

Logical attributes: Reconciliation Identifier; Reconciliation Type; Period or As Of Date; Status; Source A; Source B; Source A Balance; Source B Balance; Match Rule Set; Matched Count; Exception Count; Unexplained Difference; Completed Time; Certified By.

A reconciliation matches items by **match rules** applied in a stated order (for example: exact reference and amount; then amount and date within tolerance; then one-to-many or many-to-one groupings), each with its own **tolerance** (an amount, a percentage, or a number of days). Items left unmatched become [Exceptions](../../case/case/exception.md).

### In industries

- **Reconciliation** (Financial Services): Proves that the institution's records agree with an independent record: a correspondent (nostro) account against the correspondent's statement, a scheme settlement against the cleared items, customer Accounts against their general-ledger control account, cash in a vault or ATM against the ledger. Attributes: Reconciled Account; Counterparty Statement Reference; Business Date; Break Age. Open breaks older than the institution's limit (for example 30 days on a nostro) are escalated, and unexplained differences above a threshold are reported to finance and risk.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#reconciliation) | Reconciliation |
| [BIAN 14.0.0](../../../../references/bian-14.0.0/README.md) service domain | Account Reconciliation |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Reconciliation | compares | [Financial Transaction](../../accounts/financial-instruction/financial-transaction.md) | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| Reconciliation | compares | [Statement](../../accounts/financial-agreement/statement.md) | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| Reconciliation | compares | [Clearing Item](../../accounts/payment-order/clearing-item.md) | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| Reconciliation | identifies | [Reconciliation Exception](../../case/case/exception.md) | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |

## Lifecycle

- **Scheduled → In Progress**: both sources are available for the period or as-of date, and automatic matching runs.
- **In Progress → Exceptions Open**: matching ends with unmatched items, each recorded as an Exception and assigned.
- **In Progress or Exceptions Open → Completed**: every item is matched or is an assigned Exception, and the reconciliation proves (see rule 4).
- **Completed → Certified**: a reviewer other than the preparer signs it off. Certified is terminal; later corrections are made in the next reconciliation.

## Operations

- start
- match
- record-exception
- complete
- certify

## Integrity rules

1. Match rules run in their declared order, and every match records the rule that made it; an item is matched at most once unless the match is undone with a recorded reason.
2. A match with a difference is allowed only within the tolerance declared on the rule that made it (for example ±0.01 in amount, ±2 business days in date); the difference is recorded, and any write-off of it follows the business's write-off authority.
3. A manual match, or the undoing of a match, records who did it and why; one above the business's threshold needs a second reviewer.
4. A reconciliation proves when Source A balance minus Source B balance equals the net of its open Exceptions; one that does not prove cannot be completed.
5. A reconciliation is certified by someone other than its preparer, and by its due date (for example the next business day for a daily cash reconciliation).
