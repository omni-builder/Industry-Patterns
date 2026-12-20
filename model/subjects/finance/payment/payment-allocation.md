---
type: entity
title: "Payment Allocation"
---

# Payment Allocation

Subject: [Billing and Payments](../README.md). ABE: [Payment](README.md).

## Definition and detail

Application of some or all of a Payment to an Invoice or Charge.

Logical attributes: Allocation Identifier; Allocated Amount; Allocation Date; Allocation Status.

Rule: keep Payment separate from its allocation so one payment may settle several invoices and one invoice may receive several payments.

### In industries

- **Payment Allocation** (E-Commerce): Application of a Payment to an Order, Invoice, or Charge. Attributes: Allocation Identifier; Allocated Amount; Allocation Date; Allocation Status.
- **Payment Allocation** (Travel): Application of a Payment to Booking Items, invoices, fees, or change collections. Attributes: Allocation Identifier; Allocation Type; Allocated Amount; Allocation Date; Status.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/cross-industry.md](../../../../industry-patterns/cross-industry.md#payment-allocation) | Payment Allocation |
| [industry-patterns/e-commerce.md](../../../../industry-patterns/e-commerce.md#payment-allocation) | Payment Allocation |
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#payment-allocation) | Payment Allocation |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Payment](payment.md) | applies through | Payment Allocation | 1:M | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| Payment Allocation | settles | Invoice or Charge (review) | M:1 | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| [Payment](payment.md) | applies through | Payment Allocation | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| Payment Allocation | settles | Order, Invoice, or Charge (review) | M:1 | [e-commerce](../../../../industry-patterns/e-commerce.md) |

## Integrity rules

- Payment Allocations cannot exceed the Payment amount.
