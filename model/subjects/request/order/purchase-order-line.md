---
type: entity
title: "Purchase Order Line"
---

# Purchase Order Line

Subject: [Requests, Quotes, and Orders](../README.md).

Specializes: [Order Line](order-line.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

One Product or Service ordered from a supplier on a [Purchase Order](purchase-order.md), with its quantity, unit, price, and required date, and the progress of receiving and invoicing it.

Logical attributes: Line Identifier; Line Number; Product; Supplier Product Code; Quantity Ordered; Purchasing Unit; Conversion to Stock Unit; Quantity Ordered in Stock Unit; Unit Price; Price Source (supplier quote, price list, negotiated); Required Date; Ship-To Location; Quantity Received; Quantity Rejected; Quantity Returned; Quantity Invoiced; Amount Invoiced; Quantity Short-Closed; Purchase Requisition reference; Line Status.

### In industries

- **Purchase Order Line** (Wholesale and Distribution): one stocked item ordered for a warehouse, or a drop-ship line delivered directly to a customer's address and linked to the customer's order line.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/wholesale-distribution.md](../../../../industry-patterns/wholesale-distribution.md#suppliers-and-purchase-orders) | Purchase Order Line |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Purchase Order](purchase-order.md) | contains | Purchase Order Line | 1:M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |
| Purchase Order Line | satisfies | [Purchase Requisition](../request/purchase-requisition.md) | M:M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |
| [Goods Receipt Line](../../fulfillment/fulfillment/goods-receipt-line.md) | receives | Purchase Order Line | M:1 | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |
| [Invoice Match](../../finance/invoice/invoice-match.md) | compares | Purchase Order Line | M:1 | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |

## Lifecycle

Like an order line, its status follows its quantities: **Open → Partially Received → Received**, with **Invoiced** tracked separately; **Open or Partially Received → Short-Closed** when the remainder will not be delivered (terminal); **Open → Cancelled** when nothing was received (terminal).

## Operations

- price
- record-receipt
- record-return
- record-invoicing
- short-close
- cancel-quantity

## Integrity rules

1. Quantity is kept in the purchasing unit and in the stock unit, converted by the Product's [Unit Conversion](../../measurement/measure/unit-conversion.md) at the time of ordering; receipts and invoices are compared in the stock unit.
2. Quantity received (accepted plus rejected) never exceeds quantity ordered plus the receiving tolerance. The tolerance is the Product's, or the supplier's where it is stricter, else the business default; a Product's tolerance may be zero, and zero then means exact. Receiving beyond it requires a role authorized to override, recorded on the receipt.
3. Quantity invoiced never exceeds quantity received less quantity returned, plus the invoicing tolerance, when the supplier's matching policy is three-way; under two-way matching it never exceeds quantity ordered plus that tolerance.
4. Short-closing records the quantity closed, the reason, and who closed it; a short-closed remainder is no longer on order for availability or replenishment.
5. A drop-ship line is received when the supplier confirms delivery to the customer; that confirmation also records fulfillment of the linked customer order line.
