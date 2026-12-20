---
type: use-case
title: "Check Out Cart"
description: "Turn a shopper's cart into a submitted order: reprice, apply promotions, calculate shipping and tax, check availability, authorize payment, and accept the order."
tags: [e-commerce, canonical-model, use-case]
---

# Check Out Cart

## Goal

Convert the shopper's cart into an accepted Order whose prices, discounts, tax, and delivery promise are the ones the customer confirmed, whose payment is authorized for the total, and which is either released to fulfillment or held for review with a recorded reason.

## Actors

Customer (signed-in or guest); Payment Provider (external); Fraud Analyst (exceptions); Customer Service Agent (assisted orders).

## Trigger

The customer selects "check out" on an Active [Cart](../order/cart.md).

## Preconditions

The cart has at least one line for an Offering active in the storefront's Channel and market. Prices, promotions, and tax rules are in force for the date.

## Input

Cart lines; promotion codes; customer or guest email; ship-to and bill-to addresses; delivery method; payment method (card token, wallet, gift card, pay later); consents.

## Context

A guest in Germany has 2 T-shirts at 25.00 and 1 jacket at 120.00 in the cart (prices include 19% VAT) and enters the code WELCOME10 (10% off the order, not combinable with other order-level promotions). Standard shipping is 4.90, free over 100.00 after discounts. The guest pays 30.00 with a gift card and the rest by card.

## Flow

1. Capture the guest's email, addresses, delivery method, and consents. Enforces [Cart](../order/cart.md#integrity-rules) rule 4.
2. Apply the promotion code; it is valid, active, and not combined with another exclusive promotion: [Cart.apply-promotion-code](../order/cart.md#operations); [Promotion.qualify](../../product/offering/promotion.md#operations); [Promotion.apply](../../product/offering/promotion.md#operations). Enforces [Promotion](../../product/offering/promotion.md#integrity-rules) rules 1–2 and 5.
3. Estimate the order: reprice every line, allocate the 17.00 order discount to the lines in proportion to their value (2 × 2.50 and 12.00), apply free shipping (153.00 after discount), and calculate the tax per line for the ship-to address: [Cart.estimate](../order/cart.md#operations). Enforces [Order Line](../order/order-line.md#integrity-rules) rule 5 and [Tax](../../product/offering/price-component.md#integrity-rules).
4. Check availability for each line against available-to-promise for the delivery method, and show the delivery promise ([Inventory Item](../../resource/inventory-item/inventory-item.md)).
5. The customer confirms the totals: 153.00 including 24.43 VAT.
6. Authorize payment: the gift card for 30.00 (redeemed at acceptance) and the card for 123.00 with strong customer authentication: [Order Payment.authorize](../order/order-payment.md#operations). See [Authorize and Capture Payment](authorize-and-capture-payment.md). Enforces [Order Payment](../order/order-payment.md#integrity-rules) rule 6.
7. Check out the cart and submit the Order with the price, promotion, tax, and address snapshots: [Cart.check-out](../order/cart.md#operations); [Order.submit](../order/order.md#operations). Enforces Cart rules 1–2 and [Order](../order/order.md#integrity-rules) rules 1–2.
8. Screen the order for fraud; it passes and is accepted; the promotion redemption is counted: [Order.accept](../order/order.md#operations); [Promotion.redeem](../../product/offering/promotion.md#operations). Enforces Promotion rule 3.
9. Send the order confirmation; fulfillment starts ([Allocate and Ship Order](../../fulfillment/use-cases/allocate-and-ship-order.md)).

## Alternatives / Conditions

1. **Price, promotion, tax, or availability changed since the cart was built** (step 3 or 4): show the new values; the customer confirms or changes the cart before submitting (Cart rule 2).
2. **Code invalid, expired, already used, or not combinable** (step 2): the code is refused with the reason; the cart keeps its other promotions.
3. **Line out of stock** (step 4): offer backorder or preorder if the Offering allows it, with its own promised date; otherwise remove the line: [Cart.remove-line](../order/cart.md#operations).
4. **Card declined** (step 6): the customer offers another tender; the gift card authorization is kept for the new attempt; the cart stays Active.
5. **Fraud screening refers the order** (step 8): hold the order with reason fraud review: [Order.hold](../order/order.md#operations); a Fraud Analyst decides ([Decision.decide](../../case/decision/decision.md#operations)); on approval [Order.release-hold](../order/order.md#operations), on rejection [Order.reject](../order/order.md#operations) and void the authorizations ([Order Payment.void](../order/order-payment.md#operations)). A held order releases nothing to fulfillment (Order rule 4).
6. **Guest signs in during check-out**: merge the guest cart into the customer's cart: [Cart.merge](../order/cart.md#operations).
7. **B2B buyer over their approval limit**: the order is submitted for approval by the buying organization and held until approved.

## Outcome

An accepted Order, with authorized payment covering the total, confirmed to the customer, ready for fulfillment; or a held or rejected order with its reason.

## Output

Order number and confirmation; payment authorizations; promotion redemption; delivery promise per line.

## Postconditions

The Cart is Checked Out and unchangeable. The Order keeps the commercial snapshots that reproduce its total. The code's redemption is counted.

## Related Use Cases

[Authorize and Capture Payment](authorize-and-capture-payment.md); [Allocate and Ship Order](../../fulfillment/use-cases/allocate-and-ship-order.md); [Process Return and Refund](../../fulfillment/use-cases/process-return-and-refund.md).

## Invoked Entity Operations

[Cart.apply-promotion-code](../order/cart.md#operations); [Promotion.qualify](../../product/offering/promotion.md#operations); [Promotion.apply](../../product/offering/promotion.md#operations); [Cart.estimate](../order/cart.md#operations); [Order Payment.authorize](../order/order-payment.md#operations); [Cart.check-out](../order/cart.md#operations); [Order.submit](../order/order.md#operations); [Order.accept](../order/order.md#operations); [Promotion.redeem](../../product/offering/promotion.md#operations); [Cart.remove-line](../order/cart.md#operations); [Order.hold](../order/order.md#operations); [Decision.decide](../../case/decision/decision.md#operations); [Order.release-hold](../order/order.md#operations); [Order.reject](../order/order.md#operations); [Order Payment.void](../order/order-payment.md#operations); [Cart.merge](../order/cart.md#operations)
