---
type: entity
title: "Refund"
---

# Refund

Subject: [Billing and Payments](../README.md). ABE: [Payment](README.md).

Specializes: [Disbursement](disbursement.md). Inherit its meaning; apply the refinements below in this context.

Also known as: Refund (Travel).

## Definition and detail

A transfer of value back to a Customer or Payer.

Logical attributes: Refund Identifier; Refund Reference; Refund Amount; Currency; Refund Reason; Refund Status; Requested At; Completed At.

### In industries

- **Refund** (E-Commerce): Money returned to the customer against a captured [Order Payment](../../request/order/order-payment.md), to the original tender, for a return, a cancellation after capture, a price adjustment, or goodwill. It never exceeds the amount captured on that tender less earlier refunds and chargebacks; money only authorized is voided instead. Attributes: Refund Identifier; Order Payment; Return; Amount; Currency; Reason; Refund Status; Requested At; Completed At; Provider Reference.
- **Refund** (Travel): A return of money or credit arising from cancellation, change, disruption, overpayment, or service failure. Attributes: Refund Identifier; Refund Type; Refund Status; Requested At; Approved At; Completed At; Amount; Currency; Beneficiary; Reason.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/e-commerce.md](../../../../industry-patterns/e-commerce.md#refund) | Refund |
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#refund) | Refund |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Return](../../fulfillment/return/sales-return.md) | may cause | Refund | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| [Order Payment](../../request/order/order-payment.md) | is refunded by | Refund | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| [Cancellation](../../request/order/cancellation.md) | may produce | Refund | 1:M | [travel](../../../../industry-patterns/travel.md) |
| [Booking Change](../../travel/booking/booking-change.md) | may produce | Refund | 1:M | [travel](../../../../industry-patterns/travel.md) |
