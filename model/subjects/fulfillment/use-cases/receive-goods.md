---
type: use-case
title: "Receive Goods"
description: "Receive a supplier's delivery against open purchase order lines: count, inspect, accept or reject, value the accepted stock, record the received-not-invoiced liability, and allocate landed cost."
tags: [wholesale-distribution, canonical-model, use-case]
---

# Receive Goods

## Goal

Record exactly what the supplier delivered against what was ordered, make the accepted goods available stock at their cost, keep rejected goods apart for return, and record what is now owed but not yet invoiced.

## Actors

Receiving clerk and quality inspector (for the Distributor); Supplier and its carrier.

## Trigger

A supplier's delivery arrives at a warehouse.

## Preconditions

An issued [Purchase Order](../../request/order/purchase-order.md) of the supplier is open, not on hold, and the supplier is not on a receiving hold.

## Input

The supplier's delivery note; open purchase order lines; quality plan for the products; lot numbers.

## Context

Delivery of the 30 pallets of plasterboard ordered at 41.00, the supplier's delivery note says 31. Receiving tolerance for plasterboard is 5%. On inspection one pallet is water-damaged. Inbound freight of 155 is invoiced separately by the haulier.

## Flow

1. Record the arrival against the open purchase order lines and count it: 31 pallets: [Goods Receipt.record](../fulfillment/goods-receipt.md#operations). Enforces [Goods Receipt](../fulfillment/goods-receipt.md#integrity-rules) rule 1.
2. Check the quantity against the order: 31 is within 30 + 5% = 31.5: [Purchase Order Line.record-receipt](../../request/order/purchase-order-line.md#operations). Enforces [Purchase Order Line](../../request/order/purchase-order-line.md#integrity-rules) rule 2.
3. Inspect and split the line: 30 accepted, 1 rejected into the rejected-goods location: [Goods Receipt.inspect](../fulfillment/goods-receipt.md#operations). Enforces Goods Receipt rule 2 and [Goods Receipt Line](../fulfillment/goods-receipt-line.md#integrity-rules) rule 1.
4. Post the receipt: the accepted pallets become available stock, valued at 41.00 in a new cost layer, and the rejected pallet is held, not available: [Goods Receipt.post](../fulfillment/goods-receipt.md#operations); [Inventory Transaction.post](../../resource/inventory-item/inventory-transaction.md#operations); [Inventory Cost Layer.create](../../resource/inventory-item/inventory-cost-layer.md#operations). Enforces Goods Receipt rules 3–4 and [Inventory Item](../../resource/inventory-item/inventory-item.md#integrity-rules) rule 3.
5. Account for the receipt: inventory debited and received-not-invoiced credited for 1,230: [Journal Entry.post](../../accounting/journal-entry/journal-entry.md#operations). Enforces [Inventory Transaction](../../resource/inventory-item/inventory-transaction.md#integrity-rules) rule 8.
6. Allocate the freight estimate of 155 to the accepted pallets by value, raising their cost layer: [Landed Cost.record](../../resource/inventory-item/landed-cost.md#operations); [Landed Cost.allocate](../../resource/inventory-item/landed-cost.md#operations). Enforces [Landed Cost](../../resource/inventory-item/landed-cost.md#integrity-rules) rules 1–2.
7. Reserve the received stock for backordered customer lines in order-date sequence: [Reservation.confirm](../../scheduling/reservation/reservation.md#operations).

## Alternatives / Conditions

1. **Over tolerance** (step 2: 33 pallets delivered): the excess is refused at the dock, or received only with an authorized override recorded on the receipt (Purchase Order Line rule 2).
2. **No open purchase order**: the delivery is refused, or received pending approval where the receiving policy allows unordered receipts (Goods Receipt rule 1).
3. **Incoming inspection required**: the lot is received in quality-inspection status until released: [Material Lot.release](../../resource/inventory-item/material-lot.md#operations) or [Material Lot.reject](../../resource/inventory-item/material-lot.md#operations).
4. **Receipt recorded in error**: [Goods Receipt.reverse](../fulfillment/goods-receipt.md#operations), only while none of it is invoiced, issued, or returned.
5. **Actual freight differs from the estimate**: the difference is allocated the same way when the haulier's invoice arrives: [Landed Cost.actualize](../../resource/inventory-item/landed-cost.md#operations). Enforces Landed Cost rule 3.
6. **Rejected goods**: returned to the supplier ([Return Goods to Supplier](return-goods-to-supplier.md)).

## Outcome

Accepted goods are available stock at their full cost; rejected goods are held for return; the supplier is owed for what was accepted.

## Output

Posted goods receipt; stock transactions; cost layer; receipt journal entry; landed cost allocation; reservations for backorders.

## Postconditions

The purchase order line's received quantity is 31 (30 accepted, 1 rejected); on-order quantity falls by 30; received-not-invoiced equals the accepted value until the supplier's invoice is matched.

## Related Use Cases

[Place Purchase Order](../../request/use-cases/place-purchase-order.md); [Match and Approve Supplier Invoice](../../finance/use-cases/match-and-approve-supplier-invoice.md); [Return Goods to Supplier](return-goods-to-supplier.md); [Pick and Ship Customer Order](pick-and-ship-customer-order.md).

## Invoked Entity Operations

[Goods Receipt.record](../fulfillment/goods-receipt.md#operations); [Purchase Order Line.record-receipt](../../request/order/purchase-order-line.md#operations); [Goods Receipt.inspect](../fulfillment/goods-receipt.md#operations); [Goods Receipt.post](../fulfillment/goods-receipt.md#operations); [Inventory Transaction.post](../../resource/inventory-item/inventory-transaction.md#operations); [Inventory Cost Layer.create](../../resource/inventory-item/inventory-cost-layer.md#operations); [Journal Entry.post](../../accounting/journal-entry/journal-entry.md#operations); [Landed Cost.record](../../resource/inventory-item/landed-cost.md#operations); [Landed Cost.allocate](../../resource/inventory-item/landed-cost.md#operations); [Reservation.confirm](../../scheduling/reservation/reservation.md#operations); [Material Lot.release](../../resource/inventory-item/material-lot.md#operations); [Material Lot.reject](../../resource/inventory-item/material-lot.md#operations); [Goods Receipt.reverse](../fulfillment/goods-receipt.md#operations); [Landed Cost.actualize](../../resource/inventory-item/landed-cost.md#operations)
