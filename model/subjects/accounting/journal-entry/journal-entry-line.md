---
type: entity
title: "Journal Entry Line"
---

# Journal Entry Line

Subject: [Accounting](../README.md). ABE: [Journal Entry](README.md).

Also known as: Ledger Entry (Financial Services).

## Definition and detail

One debit or one credit, in one currency, to one [Ledger Account](../ledger-account/ledger-account.md) within a [Journal Entry](journal-entry.md).

Logical attributes: Line Identifier; Line Number; Ledger Account; Debit/Credit Indicator; Amount; Currency; Functional-Currency Amount; Exchange Rate; Accounting Dimensions (organization unit, product, cost center); Description.

### In industries

- **Ledger Entry** (Financial Services): One debit or credit produced by a posting rule for a Financial Transaction, carrying the customer Account and both the booking and value dates so that subledger and general ledger can be reconciled. Attributes: Ledger Entry Identifier; Posting Date; Value Date; Debit/Credit Indicator; Amount; Currency; Ledger Account; Customer Account; Financial Transaction; Accounting Dimension; Posting Status.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#ledger-entry) | Ledger Entry |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Journal Entry](journal-entry.md) | contains | Ledger Entry | 1:2..M | [financial-services](../../../../industry-patterns/financial-services.md) |
| Ledger Entry | posts to | [Ledger Account](../ledger-account/ledger-account.md) | M:1 | [financial-services](../../../../industry-patterns/financial-services.md) |

## Integrity rules

1. A line carries a positive amount and exactly one of debit or credit; the direction is never expressed by a negative amount.
2. A line in a currency other than the functional currency records the exchange rate and the functional-currency amount used, so that the [Journal Entry](journal-entry.md) also balances in functional currency.
3. A line is never moved to another Journal Entry or Ledger Account after posting; reclassification is a new entry.
