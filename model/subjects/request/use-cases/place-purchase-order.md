---
type: use-case
title: "Place Purchase Order"
description: "Turn open purchase requisitions or an awarded supplier quote into an approved purchase order, checking the supplier's standing, minimum order quantities, and purchasing authority, and get the supplier's acknowledgement."
tags: [wholesale-distribution, canonical-model, use-case]
---

# Place Purchase Order

## Goal

Commit to buy what is needed from the right supplier at the agreed price, in quantities the supplier accepts, approved within purchasing authority, so that receipts and invoices can later be checked against it.

## Actors

Buyer (for the Distributor); Purchasing Manager (approval); Supplier.

## Trigger

Open [Purchase Requisitions](../request/purchase-requisition.md) are due for ordering ([Replenish Stock](../../resource/use-cases/replenish-stock.md)), or a [Supplier Quote](../quote/supplier-quote.md) has been awarded.

## Preconditions

The supplier's [Supplier Account](../../party/customer-account/supplier-account.md) is approved. The products have a purchasing unit with a [Unit Conversion](../../measurement/measure/unit-conversion.md) to their stock unit.

## Input

Requisitions or awarded quote lines; supplier; prices; required dates; ship-to warehouse.

## Context

Requisitions for 30 pallets of plasterboard (central warehouse, needed in 10 days) and 120 boxes of screws. The plasterboard supplier quoted 41.00 per pallet, minimum order 24 pallets; the screws are bought in cartons of 10 boxes from the supplier's price list. The buyer's authority is 10,000 per order.

## Flow

1. Draft the purchase order for the supplier, combining the requisitions, with the quoted price and the supplier's payment terms: [Purchase Order.draft](../order/purchase-order.md#operations); [Purchase Requisition.convert](../request/purchase-requisition.md#operations). Enforces [Purchase Requisition](../request/purchase-requisition.md#integrity-rules) rule 1 and [Purchase Order](../order/purchase-order.md#integrity-rules) rule 5.
2. Price each line and convert quantities to the purchasing unit: 30 pallets; 12 cartons of 10 boxes: [Purchase Order Line.price](../order/purchase-order-line.md#operations). Enforces [Purchase Order Line](../order/purchase-order-line.md#integrity-rules) rule 1.
3. Check the supplier is not on an ordering hold and the quantities meet its minimum order quantity and order increment. Enforces Purchase Order rules 1 and 3, and [Supplier Account](../../party/customer-account/supplier-account.md#integrity-rules) rule 1.
4. The total, 1,230 + 1,560 = 2,790, is within the buyer's authority, so no approval is requested; the order is approved: [Purchase Order.approve](../order/purchase-order.md#operations). Enforces Purchase Order rule 2.
5. Issue the order to the supplier: [Purchase Order.issue](../order/purchase-order.md#operations).
6. Record the supplier's acknowledgement confirming quantities, prices, and dates: [Purchase Order.acknowledge](../order/purchase-order.md#operations).

## Alternatives / Conditions

1. **Above authority** (step 4): the order waits for the purchasing manager: [Approval.request](../../case/decision/approval.md#operations); [Approval.approve](../../case/decision/approval.md#operations) or [Approval.reject](../../case/decision/approval.md#operations). Enforces [Approval](../../case/decision/approval.md#integrity-rules) rules 1–2.
2. **Supplier on an ordering hold** (step 3): the order is refused for this supplier; the buyer chooses another supplier or waits for the hold's release date ([Supplier Account](../../party/customer-account/supplier-account.md#integrity-rules) rule 2).
3. **Below minimum order quantity** (step 3): the buyer raises the quantity to the minimum, recording the reason against the requisition (Purchase Requisition rule 1), or combines it with later needs.
4. **Supplier proposes changes** (step 6): different dates or quantities make a new version, approved again if its value exceeds what was approved: [Purchase Order.revise](../order/purchase-order.md#operations). Enforces Purchase Order rule 4.
5. **Drop-ship for a customer order**: the order ships to the customer's address and is linked to the sales order line ([Purchase Order Line](../order/purchase-order-line.md#integrity-rules) rule 5).
6. **Need withdrawn before receipt**: [Purchase Order.cancel](../order/purchase-order.md#operations) (nothing received) or, after a partial receipt, [Purchase Order Line.short-close](../order/purchase-order-line.md#operations). Enforces Purchase Order rule 6.

## Outcome

An approved, issued, and acknowledged purchase order covers the requisitions.

## Output

Purchase order sent to the supplier; supplier acknowledgement; requisitions marked ordered.

## Postconditions

Ordered quantity counts as on order in projected availability; the requisitions no longer count as requested.

## Related Use Cases

[Replenish Stock](../../resource/use-cases/replenish-stock.md); [Receive Goods](../../fulfillment/use-cases/receive-goods.md); [Match and Approve Supplier Invoice](../../finance/use-cases/match-and-approve-supplier-invoice.md).

## Invoked Entity Operations

[Purchase Order.draft](../order/purchase-order.md#operations); [Purchase Requisition.convert](../request/purchase-requisition.md#operations); [Purchase Order Line.price](../order/purchase-order-line.md#operations); [Purchase Order.approve](../order/purchase-order.md#operations); [Purchase Order.issue](../order/purchase-order.md#operations); [Purchase Order.acknowledge](../order/purchase-order.md#operations); [Approval.request](../../case/decision/approval.md#operations); [Approval.approve](../../case/decision/approval.md#operations); [Approval.reject](../../case/decision/approval.md#operations); [Purchase Order.revise](../order/purchase-order.md#operations); [Purchase Order.cancel](../order/purchase-order.md#operations); [Purchase Order Line.short-close](../order/purchase-order-line.md#operations)
