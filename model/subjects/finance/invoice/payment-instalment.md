---
type: entity
title: "Payment Instalment"
---

# Payment Instalment

Subject: [Billing and Payments](../README.md).

Also known as: Payment Schedule Line (Wholesale and Distribution).

## Definition and detail

One dated portion of an invoice's or order's amount that falls due, produced from its [Payment Terms](payment-terms.md): what is due, when, the discount available if paid early, and how much is still open.

Logical attributes: Instalment Identifier; Invoice or Order reference; Sequence; Due Date; Amount Due; Currency; Discount Amount; Discount Deadline; Amount Paid; Amount Open; Instalment Status.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/wholesale-distribution.md](../../../../industry-patterns/wholesale-distribution.md#customer-invoicing-and-payment) | Payment Instalment |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Payment Terms](payment-terms.md) | produces | Payment Instalment | 1:M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |
| [Sales Invoice](invoice.md) | is scheduled by | Payment Instalment | 1:M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |
| [Supplier Invoice](supplier-invoice.md) | is scheduled by | Payment Instalment | 1:M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |

## Lifecycle

**Open → Partially Paid → Paid**; **Open → Overdue** when its due date passes with an amount open. Paid is terminal.

## Operations

- schedule
- apply-payment

## Integrity rules

1. The instalments of an invoice add up exactly to its total, in the invoice currency's smallest unit; rounding is absorbed by the last instalment.
2. An invoice is overdue from the due date of its earliest open instalment, and ageing counts from each instalment's due date.
3. An early-payment discount is taken only by a payment received on or before the instalment's discount deadline, and only on the portion paid.
4. A payment allocated to an invoice settles its instalments oldest due date first, unless the payer states otherwise.
