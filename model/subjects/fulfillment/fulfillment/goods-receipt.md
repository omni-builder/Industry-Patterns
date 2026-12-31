---
type: entity
title: "Goods Receipt"
---

# Goods Receipt

Subject: [Fulfillment and Logistics](../README.md).

Specializes: [Delivery](delivery.md). Inherit its meaning; apply the refinements below in this context.

Also known as: Purchase Receipt (Wholesale and Distribution).

## Definition and detail

The business's receipt of goods from a supplier at one of its locations, against one or more [Purchase Orders](../../request/order/purchase-order.md): what arrived, how much was accepted and rejected after checking or inspection, where the accepted goods were put, and when. It is the evidence that the supplier delivered, and the point from which received goods are the business's stock and an amount is owed that has not yet been invoiced.

Logical attributes: Goods Receipt Identifier; Receipt Number; Receipt Status; Supplier Account; Receiving Location; Received At; Received By; Supplier's Delivery Note Number; Carrier; Lines; Inspection reference; Posting Date.

### In industries

- **Purchase Receipt** (Wholesale and Distribution): counted at the dock against the supplier's delivery note and the open purchase order lines; damaged or wrong items are received as rejected into a separate location and returned or claimed.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/wholesale-distribution.md](../../../../industry-patterns/wholesale-distribution.md#goods-receiving) | Goods Receipt |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Goods Receipt | contains | [Goods Receipt Line](goods-receipt-line.md) | 1:M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |
| Goods Receipt | is received at | [Warehouse](../../location/facility/facility.md) | M:1 | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |
| [Supplier Account](../../party/customer-account/supplier-account.md) | delivers | Goods Receipt | 1:M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |

## Lifecycle

- **Draft → Checked**: the quantities that arrived are counted per line against the supplier's delivery note.
- **Checked → In Inspection → Checked**: lines of Products whose quality plan requires incoming inspection wait for its result; meanwhile their stock is in quality-inspection status, not available.
- **Checked → Posted**: accepted quantities become stock in available (or inspection) status and rejected quantities go to a rejected location; the purchase order lines' received quantities and the received-not-invoiced liability are updated. From now on it is not edited.
- **Posted → Reversed**: a receipt recorded in error is reversed by an opposite entry that references it, only while none of its quantity has been invoiced, issued, or returned. Terminal.

## Operations

- record
- inspect
- post
- reverse

## Integrity rules

1. Every line references an open line of an issued purchase order of the same supplier, unless the business's receiving policy allows unordered receipts, which then need approval before posting.
2. Accepted plus rejected quantity on each line equals the quantity that arrived; only accepted quantity becomes available stock, and rejected quantity is held for return or claim, never available.
3. The posting date is not later than today and falls in an open [Accounting Period](../../accounting/journal-entry/accounting-period.md); a posted receipt is never edited, only reversed.
4. Posting a receipt values the accepted stock at the purchase order price converted to the stock unit and currency of the business ([Inventory Cost Layer](../../resource/inventory-item/inventory-cost-layer.md)), and records the same amount as received-not-invoiced until a [Supplier Invoice](../../finance/invoice/supplier-invoice.md) is matched to it.
5. Lot- or serial-controlled Products are received with their supplier lot or serial numbers ([Material Lot](../../resource/inventory-item/material-lot.md) rule 1).
