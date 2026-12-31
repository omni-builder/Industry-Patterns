---
type: entity
title: "Payable"
---

# Payable

Subject: [Accounting](../README.md).

## Definition and detail

An amount the Organization owes, recorded from a supplier invoice or other obligation until paid.

Logical attributes: Payable Identifier; Creditor (Supplier Account); Source Document (Supplier Invoice, expense claim, or other); Original Amount; Open Amount; Currency; Document Date; Due Date; Days Past Due; Ageing Bucket; Payment Hold; Ledger Account.

### In industries

- **Payable** (Wholesale and Distribution): one per approved [Supplier Invoice](../../finance/invoice/supplier-invoice.md), due by its [Payment Instalments](../../finance/invoice/payment-instalment.md); goods received but not yet invoiced are not a payable but an accrued received-not-invoiced liability, cleared when the invoice is approved.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/wholesale-distribution.md](../../../../industry-patterns/wholesale-distribution.md#supplier-invoices-and-payables) | Payable |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Payable | is recorded in | [Ledger Account](ledger-account.md) | M:1 | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| [Supplier Account](../../party/customer-account/supplier-account.md) | has | Payable | 1:M | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| [Disbursement](../../finance/payment/disbursement.md) | settles | Payable | M:M | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| [Supplier Invoice](../../finance/invoice/supplier-invoice.md) | creates | Payable | 1:1 | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |

## Lifecycle

- **Open → Partially Settled → Settled**: payments and supplier credits are allocated to it until the open amount is zero. Settled is terminal.
- **Open → Past Due**: the due date passes with an open amount; it ages through the same buckets as receivables.
- **Open or Past Due → On Hold → Open**: a dispute, an invoicing or payment hold on the supplier, or a missing receipt stops payment until released.

## Operations

- record
- hold
- release-hold
- settle

## Integrity rules

1. Every payable traces to the document that created it; open amount = original amount − allocated payments − supplier credits, and it is never negative (an overpayment is a debit balance the supplier owes back).
2. Ageing is counted from the due date of each instalment, not the document date.
3. A payable on hold is not included in a payment run; a payment is made only for an approved document, to the supplier's verified bank details.
4. The sum of open payables in the subledger equals the balance of the payables control [Ledger Account](ledger-account.md) at each period end.
