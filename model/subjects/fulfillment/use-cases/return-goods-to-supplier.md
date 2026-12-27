---
type: use-case
title: "Return Goods to Supplier"
description: "Return rejected, defective, or returnable goods to the supplier against its authorization, issue them at their received cost, and obtain the supplier's credit or reduce what it may invoice."
tags: [wholesale-distribution, canonical-model, use-case]
---

# Return Goods to Supplier

## Goal

Send goods back to the supplier they came from and recover their value: as a credit note when they were invoiced, or as less to invoice when they were not.

## Actors

Buyer and warehouse staff (for the Distributor); Supplier.

## Trigger

Goods are rejected at receipt, found defective later, or are returnable under the supplier's terms.

## Preconditions

The goods trace to a posted [Goods Receipt](../fulfillment/goods-receipt.md) of the supplier.

## Input

Goods receipt lines; quantities; reason; supplier's return authorization.

## Context

The water-damaged pallet rejected at receipt (received at 41.00, not yet invoiced), and 20 boxes of screws from an earlier, invoiced receipt found to be the wrong thread.

## Flow

1. Request the return from the supplier with the receipt references and reasons: [Supplier Return.request](../return/supplier-return.md#operations).
2. Record the supplier's return authorization number: [Supplier Return.authorize](../return/supplier-return.md#operations). Enforces [Supplier Return](../return/supplier-return.md#integrity-rules) rule 4.
3. Check the quantities against what each receipt line received less earlier returns. Enforces Supplier Return rule 1 and [Goods Receipt Line](../fulfillment/goods-receipt-line.md#integrity-rules) rule 3.
4. Ship the goods and issue them from stock at the cost at which their receipts placed them, and account for it: [Supplier Return.ship](../return/supplier-return.md#operations); [Inventory Transaction.post](../../resource/inventory-item/inventory-transaction.md#operations); [Journal Entry.post](../../accounting/journal-entry/journal-entry.md#operations). Enforces Supplier Return rule 2.
5. Record the returned quantities on the purchase order lines: [Purchase Order Line.record-return](../../request/order/purchase-order-line.md#operations).
6. For the uninvoiced pallet, the supplier may now invoice one pallet fewer; for the invoiced screws, receive and match the supplier's credit note: [Supplier Return.record-credit](../return/supplier-return.md#operations); [Supplier Invoice.record-credit](../../finance/invoice/supplier-invoice.md#operations). Enforces Supplier Return rule 3.

## Alternatives / Conditions

1. **Supplier refuses or reduces the credit**: [Supplier Return.dispute](../return/supplier-return.md#operations); the difference is claimed or written off with approval.
2. **Goods moved after receipt**: the return draws on the stock the receipt created, wherever it is now (Supplier Return rule 2).
3. **Return not needed after all**: [Supplier Return.cancel](../return/supplier-return.md#operations) before shipping.

## Outcome

The goods are back with the supplier and their value is recovered or not owed.

## Output

Supplier return; stock issue; supplier credit note matched.

## Postconditions

Returned quantity on each receipt line and purchase order line is updated; invoiceable quantity is reduced for uninvoiced goods; the payable is reduced by the credit for invoiced goods.

## Related Use Cases

[Receive Goods](receive-goods.md); [Match and Approve Supplier Invoice](../../finance/use-cases/match-and-approve-supplier-invoice.md).

## Invoked Entity Operations

[Supplier Return.request](../return/supplier-return.md#operations); [Supplier Return.authorize](../return/supplier-return.md#operations); [Supplier Return.ship](../return/supplier-return.md#operations); [Inventory Transaction.post](../../resource/inventory-item/inventory-transaction.md#operations); [Journal Entry.post](../../accounting/journal-entry/journal-entry.md#operations); [Purchase Order Line.record-return](../../request/order/purchase-order-line.md#operations); [Supplier Return.record-credit](../return/supplier-return.md#operations); [Supplier Invoice.record-credit](../../finance/invoice/supplier-invoice.md#operations); [Supplier Return.dispute](../return/supplier-return.md#operations); [Supplier Return.cancel](../return/supplier-return.md#operations)
