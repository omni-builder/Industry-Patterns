---
type: entity
title: "Transaction Relationship"
---

# Transaction Relationship

Subject: [Financial Accounts](../README.md). ABE: [Financial Instruction](README.md).

## Definition and detail

A typed link among Transactions, such as reversal, correction, refund, return, fee, interest, original transaction, or settlement.

Logical attributes: Relationship Identifier; Relationship Type; Source Transaction; Related Transaction; Amount; Effective Date; Reason.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#transaction-relationship) | Transaction Relationship |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Transaction Relationship | relates from | [Financial Transaction](financial-transaction.md) | M:1 | [financial-services](../../../../industry-patterns/financial-services.md) |
| Transaction Relationship | relates to | [Financial Transaction](financial-transaction.md) | M:1 | [financial-services](../../../../industry-patterns/financial-services.md) |

## Integrity rules

1. The total of refunds, returns, and reversals linked to one original transaction never exceeds the original amount.
2. A reversal relationship links exactly one original and one reversing transaction.
3. A fee or interest transaction links to the transaction or Account event that caused it, so that reversing the cause also identifies the fee to review.
