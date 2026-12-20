---
type: use-case
title: "Capture Product Order"
description: "Capture, validate, and submit a customer's order for new, changed, or ported telecommunications products, up to its acknowledgement."
tags: [telecommunications, canonical-model, use-case]
---

# Capture Product Order

## Goal

Turn a customer's accepted choice of offerings into a validated Product Order whose every item has a correct action against the customer's product inventory, a billing account, a qualification, and a credit decision, so that fulfillment can start without fallout caused by bad order data.

## Actors

Customer or Account Holder; Sales Agent or Dealer (assisted channel); Order Manager (exceptions); credit bureau (external).

## Trigger

The customer accepts a [Quote](../../request/quote/quote.md) or completes a self-service basket, or an agent records a change (upgrade, add-on, move, disconnect) for an existing customer.

## Preconditions

The customer is identified and authenticated as the Account Holder or an authorized user. The offerings are published for the customer's market and channel. For fixed services, a [Service Qualification](../service-qualification/service-qualification.md) exists for the installation address.

## Input

Customer and customer account; offerings and options; item actions (add, modify, suspend, resume, delete); installation or delivery address; requested dates; billing account; numbers to keep (port-in) or to select; device and SIM choice; quote reference, if any.

## Context

An existing mobile customer with one postpaid line orders home fibre 1 Gbit/s with a landline, keeps their current landline number from another provider, and upgrades the mobile line to an unlimited plan. Qualification for the address was completed 10 days ago and is valid for 30 days. The customer's credit class allows up to 5 lines and 1,500.00 of device financing.

## Flow

1. Capture the order with one item per product and action: add Fibre Broadband bundle (parent) with children Access Line and Voice Line, add Port-in for the landline number, modify the mobile line to the new plan: [Product Order.capture](../../request/order/product-order.md#operations).
2. Validate each item against the catalog and the inventory: the added offerings are active for the market, channel, and order date, and the modify item names the customer's existing active [Product Instance](../../product/product-instance/product-instance.md): [Product Order Item.validate](../../request/order/product-order-item.md#operations). Enforces [Product Order Item](../../request/order/product-order-item.md#integrity-rules) rule 1 and [Product Order](../../request/order/product-order.md#integrity-rules) rule 2.
3. Check that the qualification is still valid and positive for every dimension the fibre item needs (coverage, feasibility, capacity, date). Enforces [Service Qualification](../service-qualification/service-qualification.md#integrity-rules) rules 1–2.
4. Record the prices and discounts from the quote or the offering at order date on each item (the bundle discount applies only while both fibre and mobile are held). Enforces Product Order Item rule 2.
5. Assign each new item to a Billing Account — [Billing Account.add-billed-item](../../finance/invoice/billing-account.md#operations); the fibre bundle joins the existing account so that one bill covers both. Enforces [Billing Account](../../finance/invoice/billing-account.md#integrity-rules) rule 2: each item is billed through exactly one account.
6. Run the credit decision for the added recurring charges and device value: [Product Order.validate](../../request/order/product-order.md#operations). Enforces Product Order rules 1 and 5.
7. Record the dependencies: the voice line depends on the port, and the port and voice line depend on the access line. Enforces Product Order Item rule 4.
8. Submit the order; it is sent to order management and acknowledged with an order number and the expected dates: [Product Order.submit](../../request/order/product-order.md#operations); [Product Order.acknowledge](../../request/order/product-order.md#operations).
9. Fulfillment starts with [Decompose and Fulfil Service Order](decompose-and-fulfil-service-order.md); the port item raises a port request ([Port In Number](port-in-number.md)).

## Alternatives / Conditions

1. **Qualification expired or negative** (step 3): re-qualify the address; if fibre is not available, offer the alternative technology the qualification proposed or remove the item; the order is not submitted with an invalid qualification.
2. **Credit class exceeded** (step 6): require a deposit, reduce the device financing, or refer to credit review; the order stays Draft until resolved.
3. **Modify item targets a product that is suspended or has an open order** (step 2): the item is rejected with the reason; the other items may proceed only if they do not depend on it.
4. **Customer changes the order before the point of no return**: [Product Order.amend](../../request/order/product-order.md#operations); items past their point of no return cannot be amended (Product Order rule 4).
5. **Customer cancels before the point of no return**: [Product Order.cancel](../../request/order/product-order.md#operations); reserved numbers and resources are released, and no charges start.
6. **Order needs a fraud or identity check** (new customer, high device value): hold the order: [Product Order.hold](../../request/order/product-order.md#operations) until the check is decided, then [Product Order.resume](../../request/order/product-order.md#operations).

## Outcome

A submitted, acknowledged Product Order whose items are valid against the catalog and the inventory, priced, qualified, credit-checked, and linked to billing accounts.

## Output

Order number and acknowledgement; expected dates per item; prices agreed per item; credit decision.

## Postconditions

The order is In Progress or Acknowledged; each item records its action, agreed prices, billing account, and dependencies. No Product Instance is active yet and no charge has started.

## Related Use Cases

[Decompose and Fulfil Service Order](decompose-and-fulfil-service-order.md); [Port In Number](port-in-number.md); [Rate Usage and Close Bill Cycle](rate-usage-and-close-bill-cycle.md).

## Invoked Entity Operations

[Product Order.capture](../../request/order/product-order.md#operations); [Product Order Item.validate](../../request/order/product-order-item.md#operations); [Product Order.validate](../../request/order/product-order.md#operations); [Product Order.submit](../../request/order/product-order.md#operations); [Product Order.acknowledge](../../request/order/product-order.md#operations); [Product Order.amend](../../request/order/product-order.md#operations); [Product Order.cancel](../../request/order/product-order.md#operations); [Product Order.hold](../../request/order/product-order.md#operations); [Product Order.resume](../../request/order/product-order.md#operations); [Billing Account.add-billed-item](../../finance/invoice/billing-account.md#operations)
