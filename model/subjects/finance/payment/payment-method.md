---
type: entity
title: "Payment Method"
---

# Payment Method

Subject: [Billing and Payments](../README.md). ABE: [Payment](README.md).

Also known as: Payment Method (E-Commerce), Gift Card or Store Credit (E-Commerce).

## Definition and detail

A means by which a Party pays or is paid, such as a card, bank account, or wallet, held as a reference with a masked display.

Logical attributes: Payment Method Identifier; Method Type; Provider; Masked Display; Token Reference; Expiration; Method Status.

The business records a reference to the means of payment, never the full card credentials.

### In industries

- **Payment Method** (E-Commerce): A card, wallet, bank transfer, buy-now-pay-later plan, or cash on delivery offered at checkout; cards are held only as a provider token with masked display data, and each tender used on an order is an [Order Payment](../../request/order/order-payment.md). Attributes: Payment Method Identifier; Method Type; Provider; Token Reference; Masked Display; Expiration; Billing Address reference.
- **Gift Card or Store Credit** (E-Commerce): A stored-value tender with a balance, redeemed at checkout (captured at acceptance) and refundable to. A sold gift card is a liability until redeemed; store credit is issued for refunds only with the customer's choice; neither expires where the law forbids expiry. Attributes: Card or Credit Number (masked); Balance; Currency; Issued At; Expires At; Status.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/e-commerce.md](../../../../industry-patterns/e-commerce.md#gift-card-or-store-credit) | Gift Card or Store Credit |
| [industry-patterns/e-commerce.md](../../../../industry-patterns/e-commerce.md#payment-method) | Payment Method |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Customer](../../party/party/customer.md) | holds | Payment Method | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| [Order Payment](../../request/order/order-payment.md) | uses | Payment Method | M:1 | [e-commerce](../../../../industry-patterns/e-commerce.md) |
