---
type: use-case
title: "Process Return and Refund"
description: "Authorize a customer's return within the return window, receive and inspect the items, decide their disposition, and refund the amount paid to the original tender within the legal deadline."
tags: [e-commerce, canonical-model, use-case]
---

# Process Return and Refund

## Goal

Let the customer return delivered goods under the published policy and the law, refund exactly what was paid for the accepted quantity to the original tender on time, and put the returned stock back to the right use.

## Actors

Customer; Customer Service Agent; Returns Inspector; Carrier (external); Payment Provider (external).

## Trigger

The customer asks to return one or more delivered items, online or in a store, or refuses a delivery.

## Preconditions

The Order Lines were delivered ([Allocate and Ship Order](allocate-and-ship-order.md)). The merchant's return policy (window, restocking fees, final-sale items, return shipping) is published.

## Input

Order and lines to return; quantities; return reason; preferred resolution (refund, exchange, store credit); return method (drop-off, pickup, store).

## Context

The customer from the check-out example returns 1 of the 2 T-shirts 10 days after delivery, reason "too small", and asks for a refund. The merchant's policy: 30 days, free return label, no restocking fee for apparel. EU law gives a 14-day withdrawal right and requires the refund within 14 days of the withdrawal, which the merchant may withhold until it receives the goods or proof of dispatch. The T-shirt cost 25.00, less its 2.50 share of the WELCOME10 discount: 22.50 including VAT, captured on the card.

## Flow

1. Check the request: delivered 10 days ago, within the 30-day window; the item is not final sale; the quantity does not exceed the delivered quantity less earlier returns: [Sales Return.request](../return/sales-return.md#operations). Enforces [Sales Return](../return/sales-return.md#integrity-rules) rule 1 and [Return Line](../return/return-line.md#integrity-rules) rule 1.
2. Authorize the return, issue the RMA and the prepaid label, valid for 14 days: [Sales Return.authorize](../return/sales-return.md#operations).
3. The parcel is tracked back and received at the returns centre: [Sales Return.receive](../return/sales-return.md#operations).
4. Inspect the item: unworn, tags attached; accept the quantity and grade it "as new": [Sales Return.inspect](../return/sales-return.md#operations). Enforces Return Line rules 2–3.
5. Restock the item as new at the returns centre ([Inventory Item.receive](../../resource/inventory-item/inventory-item.md#operations)).
6. Calculate the refund: the amount paid for the returned quantity, unit price less its allocated discount plus its tax, 22.50; no restocking fee applies to apparel; the WELCOME10 code had no threshold, so no benefit is clawed back. Enforces Sales Return rules 2–4 and [Order Line](../../request/order/order-line.md#integrity-rules) rule 5.
7. Refund 22.50 to the card that paid for the line, and record the returned quantity on the order line: [Refund.request](../../finance/payment/refund.md#operations); [Refund.approve](../../finance/payment/refund.md#operations); [Refund.issue](../../finance/payment/refund.md#operations); [Order Payment.refund](../../request/order/order-payment.md#operations); [Order Line.record-return](../../request/order/order-line.md#operations). Enforces [Order Payment](../../request/order/order-payment.md#integrity-rules) rules 2 and 4, [Refund](../../finance/payment/refund.md#integrity-rules) rules 1–3, and Order Line rule 3.
8. Resolve the return within the legal deadline and notify the customer: [Sales Return.resolve](../return/sales-return.md#operations). Enforces Sales Return rule 6.

## Alternatives / Conditions

1. **Outside the window or final-sale item** (step 1): [Sales Return.reject](../return/sales-return.md#operations) with the reason; a goodwill store credit may be offered by an agent within their authority.
2. **Item fails inspection** (step 4: worn, damaged by the customer, wrong item): the quantity is not accepted; the item is sent back to the customer or a reduced refund is offered where the law allows deduction for diminished value (Return Line rule 2).
3. **Exchange for another size at the same price** (preferred resolution): a new Order is created for the replacement at no charge and shipped; no refund is issued (Sales Return rule 5).
4. **Promotion condition no longer met** (step 6: a "spend 100, get 10 off" or buy-two offer): the benefit given to the kept lines is deducted from the refund (Sales Return rule 4).
5. **Restocking fee or return shipping charge in the published policy** (step 6): deducted from the refund; never applied where the law forbids it for withdrawal (Sales Return rule 3).
6. **Original tender cannot receive the refund** (expired card, closed account): the merchant's stated fallback (store credit or bank transfer) is used (Order Payment rule 4): [Refund.record-failure](../../finance/payment/refund.md#operations); [Refund.reissue](../../finance/payment/refund.md#operations). A gift card portion is refunded to a new gift card.
7. **Nothing arrives within the RMA validity** (step 3): [Sales Return.expire](../return/sales-return.md#operations); the customer may request again within the window.
8. **Customer cancels the return** before sending: [Sales Return.cancel](../return/sales-return.md#operations).
9. **Chargeback already received for the payment**: no refund is issued for the disputed amount ([Handle Chargeback](../../request/use-cases/handle-chargeback.md)).
10. **Refused delivery**: the parcel's return to sender is received as a return without an RMA; the refund includes the original standard shipping where the whole order is withdrawn.

## Outcome

The customer receives the refund (or exchange) for the accepted quantity on time, and the item is back in stock or disposed of.

## Output

RMA and label; inspection result and disposition; refund to the original tender; customer notices.

## Postconditions

For the Order Line, returned quantity does not exceed delivered quantity; for the Order Payment, refunded plus charged-back amount does not exceed captured amount. The returned stock is recorded at its location and condition.

## Related Use Cases

[Allocate and Ship Order](allocate-and-ship-order.md); [Authorize and Capture Payment](../../request/use-cases/authorize-and-capture-payment.md); [Handle Chargeback](../../request/use-cases/handle-chargeback.md).

## Invoked Entity Operations

[Sales Return.request](../return/sales-return.md#operations); [Sales Return.authorize](../return/sales-return.md#operations); [Sales Return.receive](../return/sales-return.md#operations); [Sales Return.inspect](../return/sales-return.md#operations); [Inventory Item.receive](../../resource/inventory-item/inventory-item.md#operations); [Order Payment.refund](../../request/order/order-payment.md#operations); [Order Line.record-return](../../request/order/order-line.md#operations); [Sales Return.resolve](../return/sales-return.md#operations); [Sales Return.reject](../return/sales-return.md#operations); [Sales Return.expire](../return/sales-return.md#operations); [Sales Return.cancel](../return/sales-return.md#operations); [Refund.request](../../finance/payment/refund.md#operations); [Refund.approve](../../finance/payment/refund.md#operations); [Refund.issue](../../finance/payment/refund.md#operations); [Refund.record-failure](../../finance/payment/refund.md#operations); [Refund.reissue](../../finance/payment/refund.md#operations)
