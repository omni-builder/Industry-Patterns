---
type: use-case
title: "Accept Customer Order"
description: "Accept a business customer's order on its trade account: price it from the account's price list and quote, reject duplicate customer purchase orders, check credit, reserve stock, and approve exceptions."
tags: [wholesale-distribution, canonical-model, use-case]
---

# Accept Customer Order

## Goal

Turn a business customer's purchase order into an accepted Sales Order that the distributor can deliver and be paid for: at the agreed prices and terms, within the customer's credit, with stock reserved for what can be shipped and a promised date for the rest.

## Actors

Sales representative or customer service (for the Distributor); Customer (its buyer); Credit Controller (credit exceptions); Sales Manager (price exceptions).

## Trigger

The customer sends a purchase order (by EDI, portal, email, or phone), or accepts a quote.

## Preconditions

The customer has an active [Trade Account](../../party/customer-account/customer-account.md) with the selling legal entity, a [Price List](../../product/offering/price-list.md), [Payment Terms](../../finance/invoice/payment-terms.md), and a [Credit Limit](../../party/customer-account/credit-limit.md) (or the new-account default).

## Input

Customer purchase order number and date; lines (product, quantity, unit, requested date); ship-to; quote reference if any.

## Context

A building-supplies distributor. Customer Acme Builders, credit limit 50,000, open receivables 31,000 and accepted-not-invoiced orders 6,000, sends PO 7781 for 400 boxes of screws (sold per box of 100, stocked per box) and 12 pallets of plasterboard, from quote Q-118 issued last week and valid to month end.

## Flow

1. Record the order as submitted with the customer's purchase order number and its lines; the system checks no other open order from Acme carries PO 7781: [Order.submit](../order/order.md#operations). Enforces [Order](../order/order.md#integrity-rules) rule 7.
2. Price each line: the quote's prices carry over unchanged because Q-118 is issued and unexpired; lines not on the quote are priced from the account's price list and pricing rules; quantities convert from the ordered unit to the stock unit: [Order Line.price](../order/order-line.md#operations). Enforces [Quote](../quote/quote.md#integrity-rules) rules 3 and 6, [Order Line](../order/order-line.md#integrity-rules) rules 4 and 7.
3. Accept the quote as the basis of the order: [Quote.accept](../quote/quote.md#operations).
4. Check credit with this order included: exposure 31,000 + 6,000 + this order's 9,800 = 46,800, within 50,000, and the overdue amount is under the threshold: [Customer Account.check-credit](../../party/customer-account/customer-account.md#operations). Enforces [Credit Limit](../../party/customer-account/credit-limit.md#integrity-rules) rules 2–4.
5. Allocate available stock and reserve it for each line at the central warehouse: [Order Line.allocate](../order/order-line.md#operations); [Reservation.confirm](../../scheduling/reservation/reservation.md#operations). Enforces [Inventory Item](../../resource/inventory-item/inventory-item.md#integrity-rules) rule 3.
6. The plasterboard has only 8 pallets available: reserve 8 and backorder 4 with the next expected receipt's date as the promise: [Order Line.backorder](../order/order-line.md#operations).
7. Accept the order and send the customer an order acknowledgement with prices, quantities, and promised dates: [Order.accept](../order/order.md#operations).

## Alternatives / Conditions

1. **Duplicate customer PO** (step 1): another open order carries PO 7781; the order is held until the customer confirms it is a separate order, which is recorded: [Order.hold](../order/order.md#operations); [Order.release-hold](../order/order.md#operations).
2. **Over credit** (step 4): exposure would exceed the limit or the overdue amount exceeds the threshold; the order is held for credit, not rejected: [Customer Account.place-credit-hold](../../party/customer-account/customer-account.md#operations); [Order.hold](../order/order.md#operations). A payment, a raised limit ([Credit Limit.approve](../../party/customer-account/credit-limit.md#operations)), or an override by a credit authority for this order ([Customer Account.override-credit](../../party/customer-account/customer-account.md#operations)) releases it ([Customer Account](../../party/customer-account/customer-account.md#integrity-rules) rules 2–3).
3. **Price below margin floor or discount above authority** (step 2): the line waits for a sales manager's approval: [Approval.request](../../case/decision/approval.md#operations); [Approval.approve](../../case/decision/approval.md#operations). Enforces [Approval](../../case/decision/approval.md#integrity-rules) rule 1.
4. **Quote expired** (step 2): the expired prices are not used; lines are priced from the current price list or a revised quote: [Quote.revise](../quote/quote.md#operations).
5. **Drop-ship line**: a line the distributor does not stock is sourced from the supplier, who delivers directly ([Place Purchase Order](place-purchase-order.md)).
6. **Customer cancels before shipment**: [Order Line.cancel-quantity](../order/order-line.md#operations); the reservations are released: [Reservation.release](../../scheduling/reservation/reservation.md#operations).

## Outcome

The Sales Order is accepted at agreed prices and terms within credit; available stock is reserved and the rest promised.

## Output

Accepted sales order; order acknowledgement to the customer; reservations; backorders.

## Postconditions

Credit exposure includes the order's value. Reserved quantity is not available to other orders. Projected availability reflects the reservation and the backorder.

## Related Use Cases

[Pick and Ship Customer Order](../../fulfillment/use-cases/pick-and-ship-customer-order.md); [Invoice Delivered Goods](../../finance/use-cases/invoice-delivered-goods.md); [Replenish Stock](../../resource/use-cases/replenish-stock.md).

## Invoked Entity Operations

[Order.submit](../order/order.md#operations); [Order Line.price](../order/order-line.md#operations); [Quote.accept](../quote/quote.md#operations); [Customer Account.check-credit](../../party/customer-account/customer-account.md#operations); [Order Line.allocate](../order/order-line.md#operations); [Reservation.confirm](../../scheduling/reservation/reservation.md#operations); [Order Line.backorder](../order/order-line.md#operations); [Order.accept](../order/order.md#operations); [Order.hold](../order/order.md#operations); [Order.release-hold](../order/order.md#operations); [Customer Account.place-credit-hold](../../party/customer-account/customer-account.md#operations); [Credit Limit.approve](../../party/customer-account/credit-limit.md#operations); [Customer Account.override-credit](../../party/customer-account/customer-account.md#operations); [Approval.request](../../case/decision/approval.md#operations); [Approval.approve](../../case/decision/approval.md#operations); [Quote.revise](../quote/quote.md#operations); [Order Line.cancel-quantity](../order/order-line.md#operations); [Reservation.release](../../scheduling/reservation/reservation.md#operations)
