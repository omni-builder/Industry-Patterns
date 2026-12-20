---
type: entity
title: "Contract Balance"
---

# Contract Balance

Subject: [Accounting](../README.md). ABE: [Performance Obligation](README.md).

## Definition and detail

The net position of a contract with a customer at a reporting date: a **contract asset** when the business has satisfied more than it has an unconditional right to bill (unbilled revenue), or a **contract liability** when the customer has paid or been billed for more than has been satisfied (deferred revenue, customer deposits).

Logical attributes: Contract Balance Identifier; Agreement; Balance Type (contract asset or contract liability); Amount; Currency; As Of Date; Revenue Recognized to Date; Billed to Date; Impairment Allowance.

A contract asset becomes a [Receivable](../ledger-account/receivable.md) once the right to payment is unconditional (only the passage of time remains), usually when the invoice is issued.

## Source terminology

| Source | Term |
|---|---|
| ASC 606; IFRS 15 | Contract asset; Contract liability |
| [industry-patterns/professional-services.md](../../../../industry-patterns/professional-services.md#contract-balance) | Contract Balance |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Engagement](../../agreement/agreement/engagement.md) | has | Contract Balance | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |

## Integrity rules

1. A contract is presented as one net contract asset or one net contract liability, never both.
2. Contract Balance = revenue recognized to date on the contract's [Performance Obligations](performance-obligation.md) − amounts billed to date (positive: asset; negative: liability).
3. A contract asset is reclassified to a Receivable when the right to payment becomes unconditional, and is assessed for impairment like a receivable until then.
