---
type: entity
title: "Order Payment"
---

# Order Payment

Subject: [Requests, Quotes, and Orders](../README.md). ABE: [Order](README.md).

## Definition and detail

One tender the customer offered to pay an Order (a card, a wallet, a gift card, store credit, a pay-later or invoice arrangement) with the running amounts that matter to the order: how much is authorized, captured, voided, and refunded on that tender. An order paid with a gift card and a card has two Order Payments.

Logical attributes: Order Payment Identifier; Payment Method; Tender Type; Sequence; Requested Amount; Authorized Amount; Captured Amount; Voided Amount; Refunded Amount; Charged Back Amount; Remaining Authorized Amount; Currency; Status; Authorization Expires At.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/e-commerce.md](../../../../industry-patterns/e-commerce.md#order-payment) | Order Payment |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Order](order.md) | is paid through | Order Payment | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| Order Payment | uses | [Payment Method](../../finance/payment/payment-method.md) | M:1 | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| Order Payment | is authorized by | [Payment Authorization](../../finance/payment/payment-authorization.md) | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| Order Payment | is captured as | [Payment](../../finance/payment/payment.md) | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| Order Payment | is refunded by | [Refund](../../finance/payment/refund.md) | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| [Chargeback](../../case/case/dispute.md) | disputes | Order Payment | M:1 | [e-commerce](../../../../industry-patterns/e-commerce.md) |

## Lifecycle

- **Pending → Authorized**: the payment provider approves the authorization; **Pending → Declined** (terminal for that attempt; the customer may offer another tender).
- **Authorized → Partially Captured → Captured**: captures are taken as goods ship or services start; a gift card or store credit is captured (redeemed) at acceptance.
- **Authorized or Partially Captured → Voided**: the uncaptured remainder is released because lines were cancelled or the order completed for less.
- **Authorized → Expired**: the authorization lapsed before capture (card authorizations commonly last about 7 days); a reauthorization is needed before the next capture.
- **Captured or Partially Captured → Partially Refunded → Refunded**: refunds return value to this tender. Refunded is terminal.
- **Captured → Charged Back**: the card issuer reverses the payment on the cardholder's dispute; **Charged Back → Captured** when the merchant wins the representment.

## Operations

- authorize
- reauthorize
- capture
- void
- expire
- refund
- record-chargeback
- reverse-chargeback

## Integrity rules

1. Captured amount never exceeds authorized amount, unless the tender supports incremental authorization or an over-capture tolerance and that was obtained (for example tips, or a substitution that raised the price within the tolerance the scheme allows).
2. Refunded amount never exceeds captured amount on the same Order Payment; money not yet captured is released by a void, never refunded.
3. Capture follows fulfillment: for shipped goods the amount captured for a shipment is the value of the lines in it, with their allocated discounts, shipping, and tax, and capture happens no earlier than dispatch; digital goods and gift cards are captured on delivery of the code.
4. Refunds go to the original tender, in reverse order of capture across tenders (cards before gift cards, unless the merchant's policy sends value back to store credit first with the customer's consent); a different tender is used only when the original cannot receive it (expired card, closed account), and then by the merchant's stated fallback (store credit or bank transfer).
5. Before capturing against an authorization that has expired, the Order Payment is reauthorized for the remaining amount; if reauthorization is declined, the affected lines are held and the customer is asked for another tender.
6. The sum of authorized amounts across an order's Order Payments covers the order total before release to fulfillment, except for pay-later tenders (invoice, cash on delivery) where the order total is the requested amount.
7. Refunded amount plus charged-back amount never exceeds captured amount. Once a chargeback is received for an Order Payment, no refund is issued on it for the disputed amount (the issuer has already returned the money); if the merchant had refunded before the chargeback, that refund is the evidence for contesting it.
