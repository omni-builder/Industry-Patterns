---
type: use-case
title: "Match and Approve Supplier Invoice"
description: "Record a supplier's invoice once, match it to the purchase order and goods receipts within tolerance, resolve or accept variances within authority, and approve it as a payable due on its terms."
tags: [wholesale-distribution, canonical-model, use-case]
---

# Match and Approve Supplier Invoice

## Goal

Pay suppliers only what is owed: once per invoice, for goods ordered and received (or services ordered), at the agreed price, with any difference either resolved or accepted by someone entitled to accept it.

## Actors

Accounts payable clerk (for the Distributor); Buyer (resolves price and quantity differences); Finance approver (variances above the clerk's authority); Supplier.

## Trigger

A supplier's invoice arrives.

## Preconditions

The supplier has an approved [Supplier Account](../../party/customer-account/supplier-account.md) with a matching policy (three-way for stock).

## Input

The supplier's invoice (number, date, lines, tax, total); purchase order and goods receipt references.

## Context

The plasterboard supplier invoices 30 pallets at 41.50, invoice number 55012. The goods receipt accepted 30 at the ordered 41.00. Price tolerance is 1% or 20 per line, whichever is smaller.

## Flow

1. Record the invoice exactly as issued; it is refused if supplier 55012 has already been recorded: [Supplier Invoice.record](../invoice/supplier-invoice.md#operations). Enforces [Supplier Invoice](../invoice/supplier-invoice.md#integrity-rules) rule 1.
2. Match each line to its purchase order line and receipt lines: quantity 30 invoiced vs 30 accepted, no variance; price 41.50 vs 41.00, a variance of 0.50 × 30 = 15.00, above the tolerance of 12.30 (1% of 1,230, smaller than 20), so the line is a variance: [Supplier Invoice.match](../invoice/supplier-invoice.md#operations); [Invoice Match.match](../invoice/invoice-match.md#operations). Enforces [Invoice Match](../invoice/invoice-match.md#integrity-rules) rules 1–3 and [Purchase Order Line](../../request/order/purchase-order-line.md#integrity-rules) rule 3.
3. The invoice goes on hold for the price variance: [Supplier Invoice.hold](../invoice/supplier-invoice.md#operations).
4. The buyer confirms the supplier's price rise was agreed after the order; the finance approver accepts the variance, recording the reason: [Invoice Match.accept-variance](../invoice/invoice-match.md#operations). Enforces Invoice Match rule 4.
5. Release the hold and approve the invoice; the received-not-invoiced amount of 1,230 is cleared and the variance of 15 is added to the stock still on hand from that receipt: [Supplier Invoice.release-hold](../invoice/supplier-invoice.md#operations); [Supplier Invoice.approve](../invoice/supplier-invoice.md#operations); [Inventory Cost Layer.revalue](../../resource/inventory-item/inventory-cost-layer.md#operations). Enforces Supplier Invoice rules 2 and 6.
6. Record the payable for 1,245 with its instalments from the supplier's payment terms, and account for it: [Payable.record](../../accounting/ledger-account/payable.md#operations); [Payment Instalment.schedule](../invoice/payment-instalment.md#operations); [Journal Entry.post](../../accounting/journal-entry/journal-entry.md#operations). Enforces Supplier Invoice rule 4 and [Payable](../../accounting/ledger-account/payable.md#integrity-rules) rule 1.

## Alternatives / Conditions

1. **Duplicate invoice** (step 1): refused and returned to the supplier: [Supplier Invoice.reject](../invoice/supplier-invoice.md#operations).
2. **Goods not yet received** (step 2): the line stays on hold until the receipt is posted, then is matched again (Supplier Invoice rule 3): [Invoice Match.resolve](../invoice/invoice-match.md#operations).
3. **Price variance not agreed** (step 4): the supplier is asked for a credit note; the matched credit resolves the variance: [Supplier Invoice.record-credit](../invoice/supplier-invoice.md#operations).
4. **Supplier on an invoicing or payment hold**: the invoice is recorded but not scheduled for payment until the hold ends ([Supplier Account](../../party/customer-account/supplier-account.md#integrity-rules) rules 1–2; Supplier Invoice rule 5): [Payable.hold](../../accounting/ledger-account/payable.md#operations).
5. **Services or freight**: matched two-way against the order, or approved by the budget holder where no order exists ([Approval.approve](../../case/decision/approval.md#operations)).
6. **Freight invoice for landed cost**: approving it actualizes the landed cost estimated at receipt ([Receive Goods](../../fulfillment/use-cases/receive-goods.md), alternative 5).

## Outcome

The supplier's invoice is approved for what is owed and due on its terms.

## Output

Approved supplier invoice; invoice matches with variances and their acceptance; payable and instalments; journal entry.

## Postconditions

Received-not-invoiced for the matched receipt lines is zero; the payable equals the approved total; the price variance is in stock value (or cost of goods sold for stock already sold).

## Related Use Cases

[Receive Goods](../../fulfillment/use-cases/receive-goods.md); [Place Purchase Order](../../request/use-cases/place-purchase-order.md); [Return Goods to Supplier](../../fulfillment/use-cases/return-goods-to-supplier.md).

## Invoked Entity Operations

[Supplier Invoice.record](../invoice/supplier-invoice.md#operations); [Supplier Invoice.match](../invoice/supplier-invoice.md#operations); [Invoice Match.match](../invoice/invoice-match.md#operations); [Supplier Invoice.hold](../invoice/supplier-invoice.md#operations); [Invoice Match.accept-variance](../invoice/invoice-match.md#operations); [Supplier Invoice.release-hold](../invoice/supplier-invoice.md#operations); [Supplier Invoice.approve](../invoice/supplier-invoice.md#operations); [Inventory Cost Layer.revalue](../../resource/inventory-item/inventory-cost-layer.md#operations); [Payable.record](../../accounting/ledger-account/payable.md#operations); [Payment Instalment.schedule](../invoice/payment-instalment.md#operations); [Journal Entry.post](../../accounting/journal-entry/journal-entry.md#operations); [Supplier Invoice.reject](../invoice/supplier-invoice.md#operations); [Invoice Match.resolve](../invoice/invoice-match.md#operations); [Supplier Invoice.record-credit](../invoice/supplier-invoice.md#operations); [Payable.hold](../../accounting/ledger-account/payable.md#operations); [Approval.approve](../../case/decision/approval.md#operations)
