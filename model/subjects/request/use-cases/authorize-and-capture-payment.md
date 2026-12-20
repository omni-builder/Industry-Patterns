---
type: use-case
title: "Authorize and Capture Payment"
description: "Authorize an order's payment at check-out, capture it shipment by shipment, reauthorize when an authorization expires, and void what is no longer needed."
tags: [e-commerce, canonical-model, use-case]
---

# Authorize and Capture Payment

## Goal

Take the customer's money only for what is shipped, never more than was authorized, across one or more tenders and split shipments, and release any authorized amount that will not be needed.

## Actors

Customer; Payment Provider (external); card issuer (external); order management acting for the Merchant; Customer Service Agent (exceptions).

## Trigger

An order is submitted at check-out ([Check Out Cart](check-out-cart.md)); then each shipment is dispatched, a line is cancelled, or an authorization reaches its expiry.

## Preconditions

The Order has a total and one or more payment methods tokenized by the payment provider; raw card data is never held ([Payment Method](../../finance/payment/payment-method.md)).

## Input

Order total and lines; tenders and their amounts; authorization references and expiry; shipments with their lines; cancellations.

## Context

The order from the check-out example: 153.00 total, 30.00 on a gift card and 123.00 on a card. The jacket (108.00 after its discount) ships from a warehouse on day 2; the two T-shirts (45.00) are backordered and ship on day 9. Card authorizations expire after 7 days.

## Flow

1. Authorize each tender at check-out: the gift card for 30.00, captured (redeemed) at acceptance, and the card for 123.00: [Order Payment.authorize](../order/order-payment.md#operations); [Payment Authorization.authorize](../../finance/payment/payment-authorization.md#operations); [Order Payment.capture](../order/order-payment.md#operations). The authorized amounts cover the order total before release to fulfillment ([Order Payment](../order/order-payment.md#integrity-rules) rule 6).
2. The order is released to fulfillment ([Allocate and Ship Order](../../fulfillment/use-cases/allocate-and-ship-order.md)).
3. On dispatch of the jacket shipment on day 2, capture its value from the card, after applying the gift card amount already captured: 108.00 − 30.00 = 78.00: [Order Payment.capture](../order/order-payment.md#operations); [Payment Authorization.capture](../../finance/payment/payment-authorization.md#operations) ([Payment Authorization](../../finance/payment/payment-authorization.md#integrity-rules) rule 1). Enforces Order Payment rules 1 and 3 and [Shipment](../../fulfillment/fulfillment/shipment.md#integrity-rules) rule 2.
4. On day 9 the card authorization has expired (day 7); reauthorize the remaining 45.00 before capture: [Order Payment.reauthorize](../order/order-payment.md#operations). The expired authorization cannot be captured; the reauthorization is a new one referencing it — [Payment Authorization.expire](../../finance/payment/payment-authorization.md#operations); [Payment Authorization.request](../../finance/payment/payment-authorization.md#operations) (Payment Authorization rule 2). Enforces Order Payment rule 5.
5. On dispatch of the T-shirts shipment, capture 45.00: [Order Payment.capture](../order/order-payment.md#operations).
6. The order is fully captured (30.00 + 78.00 + 45.00 = 153.00); no authorized amount remains open.

## Alternatives / Conditions

1. **Line cancelled before shipment**: void the uncaptured amount for that line, with its allocated discount, shipping, and tax: [Order Payment.void](../order/order-payment.md#operations); [Payment Authorization.reverse](../../finance/payment/payment-authorization.md#operations); money not captured is voided, never refunded (rule 2; Payment Authorization rule 4).
2. **Reauthorization declined** (step 4): hold the affected lines and ask the customer for another tender; if none is given within the merchant's period (for example 3 days), cancel the lines ([Cancellation.request](../order/cancellation.md#operations)).
3. **Authorization expires with nothing left to ship**: [Order Payment.expire](../order/order-payment.md#operations); no capture is attempted.
4. **Substituted item costs more** (within the scheme tolerance and with incremental authorization): capture up to the allowed over-capture, or raise the authorization — [Payment Authorization.increment](../../finance/payment/payment-authorization.md#operations); above it, reauthorize for the difference (rule 1; Payment Authorization rule 3).
5. **Digital goods or gift cards sold**: captured when the code is delivered, not at dispatch (rule 3).
6. **Pay-later tender** (invoice, cash on delivery): no authorization; the amount is collected later, and the order is released on the merchant's credit decision (rule 6).
7. **Customer returns goods after capture**: refund to the original tender ([Process Return and Refund](../../fulfillment/use-cases/process-return-and-refund.md)).

## Outcome

The customer is charged once for each shipped line, never more than authorized, and holds no lingering authorization.

## Output

Authorizations, reauthorizations, captures, and voids per tender, with provider references; settlement records from the payment provider ([Settlement](../../finance/payment/settlement.md)).

## Postconditions

For each Order Payment, captured ≤ authorized, and captured amounts match dispatched lines. The order's captures reconcile to the provider's settlement.

## Related Use Cases

[Check Out Cart](check-out-cart.md); [Handle Chargeback](handle-chargeback.md); [Allocate and Ship Order](../../fulfillment/use-cases/allocate-and-ship-order.md).

## Invoked Entity Operations

[Order Payment.authorize](../order/order-payment.md#operations); [Order Payment.capture](../order/order-payment.md#operations); [Order Payment.reauthorize](../order/order-payment.md#operations); [Order Payment.void](../order/order-payment.md#operations); [Order Payment.expire](../order/order-payment.md#operations); [Payment Authorization.authorize](../../finance/payment/payment-authorization.md#operations); [Payment Authorization.capture](../../finance/payment/payment-authorization.md#operations); [Payment Authorization.expire](../../finance/payment/payment-authorization.md#operations); [Payment Authorization.request](../../finance/payment/payment-authorization.md#operations); [Payment Authorization.reverse](../../finance/payment/payment-authorization.md#operations); [Payment Authorization.increment](../../finance/payment/payment-authorization.md#operations); [Cancellation.request](../order/cancellation.md#operations)
