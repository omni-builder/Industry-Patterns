---
type: use-case
title: "Pick and Ship Customer Order"
description: "Release an accepted sales order to the warehouse within credit, pick and pack it from reserved stock, dispatch it, issue the stock at cost, and record delivered quantities within tolerance."
tags: [wholesale-distribution, canonical-model, use-case]
---

# Pick and Ship Customer Order

## Goal

Deliver what the customer ordered, from the stock reserved for it, on the promised date, and leave stock, its value, the order's delivered quantities, and the accounts consistent with what left the warehouse.

## Actors

Warehouse staff (for the Distributor); Credit Controller (release exceptions); Carrier or the distributor's own delivery vehicle; Customer (receiver).

## Trigger

An accepted Sales Order's lines are due for dispatch ([Accept Customer Order](../../request/use-cases/accept-customer-order.md)).

## Preconditions

Stock is reserved for the lines. The order is not held.

## Input

Order lines due; reservations; delivery route or carrier.

## Context

Acme Builders' order: 400 boxes of screws and 8 of 12 pallets of plasterboard reserved at the central warehouse, due tomorrow on the distributor's own truck. Over-delivery tolerance: 0 for screws, 5% for plasterboard.

## Flow

1. Re-check the customer's credit at release, since payments and other orders may have changed it: [Customer Account.check-credit](../../party/customer-account/customer-account.md#operations). Enforces [Order](../../request/order/order.md#integrity-rules) rule 8.
2. Release the order to the warehouse as a fulfillment order for the reserved quantities: [Fulfillment Order.release](../fulfillment/fulfillment-order.md#operations); [Fulfillment Order.accept](../fulfillment/fulfillment-order.md#operations).
3. Pick the reserved stock, by lot where the product is lot-controlled, and record what was picked: [Fulfillment Order.record-pick](../fulfillment/fulfillment-order.md#operations); [Reservation.start-use](../../scheduling/reservation/reservation.md#operations). Enforces [Material Lot](../../resource/inventory-item/material-lot.md#integrity-rules) rule 2.
4. Pack and dispatch: [Shipment.pack](../fulfillment/shipment.md#operations); [Shipment.dispatch](../fulfillment/shipment.md#operations). Enforces [Shipment](../fulfillment/shipment.md#integrity-rules) rule 1.
5. Post the stock issue for what shipped, costed from the item's cost layers, and account for it (cost of goods sold against inventory): [Inventory Transaction.post](../../resource/inventory-item/inventory-transaction.md#operations); [Inventory Cost Layer.consume](../../resource/inventory-item/inventory-cost-layer.md#operations); [Journal Entry.post](../../accounting/journal-entry/journal-entry.md#operations). Enforces [Inventory Item](../../resource/inventory-item/inventory-item.md#integrity-rules) rule 2, [Inventory Cost Layer](../../resource/inventory-item/inventory-cost-layer.md#integrity-rules) rule 2, and [Inventory Transaction](../../resource/inventory-item/inventory-transaction.md#integrity-rules) rule 8.
6. Record delivery with the customer's signature: [Shipment.deliver](../fulfillment/shipment.md#operations); [Delivery.record-delivery](../fulfillment/delivery.md#operations). Enforces [Delivery](../fulfillment/delivery.md#integrity-rules) rule 1.
7. Record delivered quantities on the order lines and release what is left of the reservations: [Order Line.record-fulfillment](../../request/order/order-line.md#operations); [Reservation.release](../../scheduling/reservation/reservation.md#operations); [Fulfillment Order.complete](../fulfillment/fulfillment-order.md#operations). Enforces [Order Line](../../request/order/order-line.md#integrity-rules) rule 2.

## Alternatives / Conditions

1. **Credit no longer sufficient** (step 1): the order is held before release, not after picking: [Order.hold](../../request/order/order.md#operations); released by payment or override ([Accept Customer Order](../../request/use-cases/accept-customer-order.md), alternative 2).
2. **Short pick** (step 3: damaged pallet): [Fulfillment Order.reject-line](../fulfillment/fulfillment-order.md#operations) for the short quantity; it is backordered and the customer told.
3. **Delivery above tolerance** (step 7: the customer accepts 9 pallets where 8 were due and the 5% tolerance allows 8.4): the extra pallet is recorded only with an authorized override, else it is not delivered (Order Line rule 2).
4. **Backorder arrives**: the remaining 4 pallets are reserved on receipt ([Receive Goods](receive-goods.md)) and shipped by the same flow.
5. **Customer refuses part of the delivery**: [Delivery.record-refusal](../fulfillment/delivery.md#operations); the refused goods come back to stock as a customer return.
6. **Remainder no longer wanted**: [Order Line.cancel-quantity](../../request/order/order-line.md#operations) short-closes it; the order completes when every line is delivered and invoiced or short-closed ([Order](../../request/order/order.md#lifecycle)).

## Outcome

The goods are delivered with evidence; delivered quantities, stock, and its value reflect the shipment.

## Output

Shipment and delivery evidence; stock issue transactions; cost-of-goods-sold journal entry; delivered quantities ready to invoice.

## Postconditions

On hand and reserved quantities are reduced by what shipped; inventory value is reduced by the cost of the layers consumed; delivered-not-invoiced quantity is ready for [Invoice Delivered Goods](../../finance/use-cases/invoice-delivered-goods.md).

## Related Use Cases

[Accept Customer Order](../../request/use-cases/accept-customer-order.md); [Invoice Delivered Goods](../../finance/use-cases/invoice-delivered-goods.md); [Receive Goods](receive-goods.md).

## Invoked Entity Operations

[Customer Account.check-credit](../../party/customer-account/customer-account.md#operations); [Fulfillment Order.release](../fulfillment/fulfillment-order.md#operations); [Fulfillment Order.accept](../fulfillment/fulfillment-order.md#operations); [Fulfillment Order.record-pick](../fulfillment/fulfillment-order.md#operations); [Reservation.start-use](../../scheduling/reservation/reservation.md#operations); [Shipment.pack](../fulfillment/shipment.md#operations); [Shipment.dispatch](../fulfillment/shipment.md#operations); [Inventory Transaction.post](../../resource/inventory-item/inventory-transaction.md#operations); [Inventory Cost Layer.consume](../../resource/inventory-item/inventory-cost-layer.md#operations); [Journal Entry.post](../../accounting/journal-entry/journal-entry.md#operations); [Shipment.deliver](../fulfillment/shipment.md#operations); [Delivery.record-delivery](../fulfillment/delivery.md#operations); [Order Line.record-fulfillment](../../request/order/order-line.md#operations); [Reservation.release](../../scheduling/reservation/reservation.md#operations); [Fulfillment Order.complete](../fulfillment/fulfillment-order.md#operations); [Order.hold](../../request/order/order.md#operations); [Fulfillment Order.reject-line](../fulfillment/fulfillment-order.md#operations); [Delivery.record-refusal](../fulfillment/delivery.md#operations); [Order Line.cancel-quantity](../../request/order/order-line.md#operations)
