---
type: entity
title: "Financial Transaction"
---

# Financial Transaction

Subject: [Financial Accounts](../README.md). ABE: [Financial Instruction](README.md).

## Definition and detail

A business occurrence that changes or confirms financial value, rights, obligations, or position.

Logical attributes: Transaction Identifier; Transaction Type; Transaction Code; Booking Status; Direction (debit or credit); Transaction Time; Booking Date; Value Date; Posting Time; Amount; Currency; Account; Counterparty; Channel; Customer-Initiated Indicator; External Reference; Original Transaction.

**Status dimensions.** A transaction's own status is its booking status (Pending, Booked, Reversed). Whether it was authorized is recorded on its [Transaction Authorization](../../finance/payment/transaction-authorization.md); whether it has cleared and settled between institutions is recorded on its [Clearing Item](../payment-order/clearing-item.md) and [Settlement](../../finance/payment/settlement.md). A booked transaction may be uncleared and a cleared item unsettled, so these are never one status chain.

**Dates.** Transaction time is when the event happened; booking date is the business date it was posted; value date is the date from which it counts for interest and availability; settlement date is when the interbank obligation is discharged.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#financial-transaction) | Financial Transaction |
| [BIAN 14.0.0](../../../../references/bian-14.0.0/README.md) service domain | Position Keeping |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Instruction](financial-instruction.md) | produces | Financial Transaction | 1:0..M | [financial-services](../../../../industry-patterns/financial-services.md) |
| Financial Transaction | produces | [Journal Entry](../../accounting/journal-entry/journal-entry.md) | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| Financial Transaction | relates to | Financial Transaction | M:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| [Payment Order](../payment-order/payment-order.md) | produces | Financial Transaction | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| Transaction | may be challenged by | [Dispute](../../case/case/dispute.md) | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| [Monitoring Alert](../due-diligence-case/monitoring-alert.md) | cites | Financial Transaction | M:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| [Reconciliation](../../finance/payment/reconciliation.md) | compares | Financial Transaction | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |

## Lifecycle

- **Pending → Booked**: it is posted on a business date; the ledger balance changes and its Journal Entries are produced. A pending (memo-posted) card transaction affects only the available balance, through its [Hold](../financial-agreement/hold.md).
- **Pending → Cancelled**: its authorization expires or is reversed before it posts. Terminal.
- **Booked → Reversed**: a linked reversing transaction (a reversal, return, or chargeback credit) is booked. Both stay on record; Reversed is terminal for the original.

## Operations

- memo-post
- book
- reverse

## Integrity rules

1. A booked transaction is never changed: amount, Account, currency, and dates stay as booked. Corrections are new transactions linked by a [Transaction Relationship](transaction-relationship.md).
2. Booking produces [Journal Entries](../../accounting/journal-entry/journal-entry.md) that balance in each currency; a transaction whose posting rules do not produce a balanced entry is not booked.
3. The booking date is the business date of posting. The value date may be earlier (back-valued) only within the limit the Product Version allows (for example 30 days, with approval beyond it), or later (forward-valued); the value date drives interest and, for deposits, availability.
4. A reversal references the original, has the same amount and currency and the opposite direction, and is booked at most once per original.
5. A transaction whose external reference (end-to-end reference, scheme trace number, card retrieval reference) matches one already booked within the duplicate window is refused as a duplicate.
6. The transaction code decides the posting rule, fee eligibility, statement description, and whether the transaction is customer-initiated for dormancy.
