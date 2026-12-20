---
type: use-case
title: "Allocate and Ship Order"
description: "Source an accepted order's lines to fulfillment locations, release, pick, pack, and dispatch them as one or more shipments, track them to delivery, and keep the order and payment in step."
tags: [e-commerce, canonical-model, use-case]
---

# Allocate and Ship Order

## Goal

Deliver every line of an accepted Order by the promised date at the lowest cost the sourcing rules allow, splitting it across locations and shipments only when needed, and keep the Order's quantities, the customer's notifications, and the payment captures consistent with what actually shipped.

## Actors

Order management acting for the Merchant; Fulfillment Provider (warehouse, store, or drop-ship supplier); Carrier (external); Customer; Customer Service Agent (exceptions).

## Trigger

An Order is accepted and not held ([Check Out Cart](../../request/use-cases/check-out-cart.md)).

## Preconditions

The Order's payment authorizations cover the lines to be released. Inventory positions and the merchant's sourcing rules are known for each [Fulfillment Location](../../location/facility/facility.md).

## Input

Order lines and quantities; ship-to address and delivery method; promised dates; inventory by location; sourcing rules; carrier services.

## Context

The order from the check-out example: 1 jacket and 2 T-shirts to Berlin, standard delivery promised in 2–4 days. The jacket is in stock at the central warehouse; the T-shirts are out of stock there and backordered, with a purchase receipt expected on day 8. A store in Hamburg holds 1 T-shirt, but the merchant's rule prefers not to split a line across locations.

## Flow

1. Allocate each line against available-to-promise: the jacket at the central warehouse; the T-shirts backordered with a new promised date: [Order Line.allocate](../../request/order/order-line.md#operations); [Order Line.backorder](../../request/order/order-line.md#operations). Enforces [Order Line](../../request/order/order-line.md#integrity-rules) rule 2.
2. Source the jacket to the central warehouse by the sourcing rules (ship complete where possible, otherwise nearest location with stock): [Fulfillment Order.source](../fulfillment/fulfillment-order.md#operations). Enforces [Fulfillment Order](../fulfillment/fulfillment-order.md#integrity-rules) rule 2.
3. Release the fulfillment order to the warehouse: the order is not held and its payment covers the line: [Fulfillment Order.release](../fulfillment/fulfillment-order.md#operations). Enforces Fulfillment Order rule 1 and [Order](../../request/order/order.md#integrity-rules) rule 4.
4. The warehouse accepts, picks, and records the pick: [Fulfillment Order.accept](../fulfillment/fulfillment-order.md#operations); [Fulfillment Order.record-pick](../fulfillment/fulfillment-order.md#operations).
5. Pack the jacket in a package and record the shipment items: [Shipment.pack](../fulfillment/shipment.md#operations).
6. Hand the parcel to the carrier and dispatch the shipment; tracking is sent to the customer, and the payment for the shipped lines is captured: [Shipment.dispatch](../fulfillment/shipment.md#operations); [Order Payment.capture](../../request/order/order-payment.md#operations). Enforces [Shipment](../fulfillment/shipment.md#integrity-rules) rules 1–2 and [Order Payment](../../request/order/order-payment.md#integrity-rules) rule 3.
7. Record the carrier's tracking events until delivery, with the delivery evidence: [Shipment.record-carrier-event](../fulfillment/shipment.md#operations); [Shipment.deliver](../fulfillment/shipment.md#operations); [Delivery.record-delivery](../fulfillment/delivery.md#operations). Enforces [Delivery](../fulfillment/delivery.md#integrity-rules) rules 1–2.
8. Record the fulfilled quantity on the order line and complete the fulfillment order: [Order Line.record-fulfillment](../../request/order/order-line.md#operations); [Fulfillment Order.complete](../fulfillment/fulfillment-order.md#operations).
9. When the T-shirts are received on day 8, allocate and ship them in a second fulfillment order and shipment (steps 2–8); the payment is reauthorized if its authorization has expired ([Authorize and Capture Payment](../../request/use-cases/authorize-and-capture-payment.md)).
10. When every line's fulfilled plus cancelled quantity equals its ordered quantity, complete the Order: [Order.complete](../../request/order/order.md#operations). Enforces Order rule 5.

## Alternatives / Conditions

1. **Location rejects a line** (step 4: stock found damaged or missing): [Fulfillment Order.reject-line](../fulfillment/fulfillment-order.md#operations); the line is re-sourced or backordered the same business day and the customer told the new date (Fulfillment Order rule 3).
2. **Customer cancels before packing**: [Fulfillment Order.cancel](../fulfillment/fulfillment-order.md#operations) for the line; [Order Line.cancel-quantity](../../request/order/order-line.md#operations); the uncaptured authorization is voided. After packing, the customer is offered a return instead (Fulfillment Order rule 4).
3. **Click and collect**: the line is sourced to a store; [Fulfillment Order.ready-for-pickup](../fulfillment/fulfillment-order.md#operations); the customer collects with the pickup code; an order not collected within the hold period (for example 7 days) is cancelled and refunded.
4. **Delivery attempt fails** (step 7): [Delivery.record-failed-attempt](../fulfillment/delivery.md#operations); after the carrier's maximum attempts the parcel goes to a pickup point or returns to sender (Delivery rule 3); a returned parcel is refunded or reshipped at the customer's choice.
5. **Carrier exception or lost parcel** (step 7): [Shipment.record-exception](../fulfillment/shipment.md#operations); after the lost-parcel threshold, [Shipment.declare-lost](../fulfillment/shipment.md#operations); reship or refund, and claim from the carrier (Shipment rule 3).
6. **Customer refuses delivery**: [Delivery.record-refusal](../fulfillment/delivery.md#operations); handled as a return ([Process Return and Refund](process-return-and-refund.md)).
7. **Drop-ship line**: the fulfillment order is sent to the supplier, who dispatches and reports tracking; capture still follows the supplier's dispatch.
8. **Customer prefers one parcel**: the merchant may hold shipped-ready lines until the backorder arrives, if its policy offers "ship complete"; the promise date is the later line's.

## Outcome

Every line is delivered or cancelled, with tracking and delivery evidence, and the Order is Completed.

## Output

Fulfillment orders; shipments with tracking numbers; delivery records; customer notifications; captures for shipped lines.

## Postconditions

For each Order Line, fulfilled plus cancelled quantity equals ordered quantity. Captured amounts match shipped lines. Inventory reflects the picks.

## Related Use Cases

[Check Out Cart](../../request/use-cases/check-out-cart.md); [Authorize and Capture Payment](../../request/use-cases/authorize-and-capture-payment.md); [Process Return and Refund](process-return-and-refund.md).

## Invoked Entity Operations

[Order Line.allocate](../../request/order/order-line.md#operations); [Order Line.backorder](../../request/order/order-line.md#operations); [Fulfillment Order.source](../fulfillment/fulfillment-order.md#operations); [Fulfillment Order.release](../fulfillment/fulfillment-order.md#operations); [Fulfillment Order.accept](../fulfillment/fulfillment-order.md#operations); [Fulfillment Order.record-pick](../fulfillment/fulfillment-order.md#operations); [Shipment.pack](../fulfillment/shipment.md#operations); [Shipment.dispatch](../fulfillment/shipment.md#operations); [Order Payment.capture](../../request/order/order-payment.md#operations); [Shipment.record-carrier-event](../fulfillment/shipment.md#operations); [Shipment.deliver](../fulfillment/shipment.md#operations); [Delivery.record-delivery](../fulfillment/delivery.md#operations); [Order Line.record-fulfillment](../../request/order/order-line.md#operations); [Fulfillment Order.complete](../fulfillment/fulfillment-order.md#operations); [Order.complete](../../request/order/order.md#operations); [Fulfillment Order.reject-line](../fulfillment/fulfillment-order.md#operations); [Fulfillment Order.cancel](../fulfillment/fulfillment-order.md#operations); [Order Line.cancel-quantity](../../request/order/order-line.md#operations); [Fulfillment Order.ready-for-pickup](../fulfillment/fulfillment-order.md#operations); [Delivery.record-failed-attempt](../fulfillment/delivery.md#operations); [Shipment.record-exception](../fulfillment/shipment.md#operations); [Shipment.declare-lost](../fulfillment/shipment.md#operations); [Delivery.record-refusal](../fulfillment/delivery.md#operations)
