---
type: entity
title: "Ledger Account"
---

# Ledger Account

Subject: [Accounting](../README.md). ABE: [Ledger Account](README.md).

## Definition and detail

A controlled accounting classification to which entries are posted.

Logical attributes: Ledger Account Identifier; Ledger Account Code; Ledger Account Name; Ledger Account Type (asset, liability, equity, income, expense); Normal Balance (debit or credit); Postable or Summary; Parent Account; Chart of Accounts; Currency Policy; Institution Unit; Control Account Indicator; Status.

### In industries

- **Ledger Account** (Financial Services): A general-ledger account such as customer deposits, loans receivable, accrued interest, suspense, or currency position; customer Accounts are a subledger beneath a control Ledger Account, mapped through the Product Version's posting rules. Attributes: Subledger Product; Revaluation Indicator; Regulatory Reporting Line.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#ledger-account) | Ledger Account |
| [BIAN 14.0.0](../../../../references/bian-14.0.0/README.md) service domain | Financial Accounting |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Ledger Entry](../journal-entry/journal-entry-line.md) | posts to | Ledger Account | M:1 | [financial-services](../../../../industry-patterns/financial-services.md) |

## Integrity rules

1. Entries post only to an active, postable Ledger Account; a summary account's balance is the sum of its children.
2. A Ledger Account with a nonzero balance cannot be closed; its balance is first transferred by a journal entry.
3. The balance of a control Ledger Account equals the sum of the balances of the subledger accounts it controls (for a bank, the customer Accounts of the products mapped to it) at every end of day; a difference is a Reconciliation Exception.
4. At period end, balances of revaluable foreign-currency accounts are revalued at the closing rate and the difference is posted to the exchange revaluation account.
