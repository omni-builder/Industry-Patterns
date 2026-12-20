---
type: entity
title: "Payment Allocation"
---

# Payment Allocation

Subject: [Billing and Payments](../README.md). ABE: [Payment](README.md).

Also known as: Loan Payment Application (Financial Services).

## Definition and detail

Application of some or all of a Payment to an Invoice or Charge.

Logical attributes: Allocation Identifier; Allocated Amount; Allocation Date; Allocation Status.

Rule: keep Payment separate from its allocation so one payment may settle several invoices and one invoice may receive several payments.

### In industries

- **Payment Allocation** (E-Commerce): Application of a Payment to an Order, Invoice, or Charge. Attributes: Allocation Identifier; Allocated Amount; Allocation Date; Allocation Status.
- **Payment Allocation** (Travel): Application of a Payment to Booking Items, invoices, fees, or change collections. Attributes: Allocation Identifier; Allocation Type; Allocated Amount; Allocation Date; Status.
- **Loan Payment Application** (Financial Services): The application of a loan payment to the amounts due on a Loan's [Scheduled Payments](../../accounts/credit-facility/scheduled-payment.md), oldest installment first, in the order of the Agreement's payment waterfall (by default fees and charges due, then interest due, then principal due); any remainder goes to the next installment, to principal prepayment, or to unapplied funds, as the Agreement says. See the [Loan](../../accounts/credit-facility/loan.md) integrity rules. Attributes: Allocation Identifier; Loan; Scheduled Payment; Component (fee, interest, principal, escrow, unapplied); Allocated Amount; Effective Date; Waterfall Version; Reversal Of.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/cross-industry.md](../../../../industry-patterns/cross-industry.md#payment-allocation) | Payment Allocation |
| [industry-patterns/e-commerce.md](../../../../industry-patterns/e-commerce.md#payment-allocation) | Payment Allocation |
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#payment-allocation) | Payment Allocation |
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#loan-payment-application) | Loan Payment Application |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Payment](payment.md) | applies through | Payment Allocation | 1:M | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| Payment Allocation | settles | [Invoice](../invoice/invoice.md) | M:0..1 | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| Payment Allocation | settles | [Charge](../invoice/charge.md) | M:0..1 | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| [Payment](payment.md) | applies through | Payment Allocation | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| Payment Allocation | settles | [Order](../../request/order/order.md) | M:1 | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| Loan Payment Application | settles | [Scheduled Payment](../../accounts/credit-facility/scheduled-payment.md) | M:1 | [financial-services](../../../../industry-patterns/financial-services.md) |

## Integrity rules

- Payment Allocations cannot exceed the Payment amount.
