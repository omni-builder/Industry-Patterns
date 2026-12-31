---
type: entity
title: "Purchase Order"
---

# Purchase Order

Subject: [Requests, Quotes, and Orders](../README.md).

Specializes: [Order](order.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

An Order the business places with a supplier: its commitment to buy stated Products or Services, in stated quantities, at stated prices and terms, delivered to stated locations by stated dates. The business is the ordering party; the supplier, through its [Supplier Account](../../party/customer-account/supplier-account.md), is the party that accepts and fulfills.

Logical attributes: Purchase Order Identifier; Purchase Order Number; Purchase Order Status; Supplier Account; Buying Legal Entity; Order Date; Required Date; Ship-To Location; Currency; Payment Terms; Incoterms or Delivery Terms; Supplier Quote reference; Approval reference; Supplier Acknowledgement Reference; Total Amount; Version.

### In industries

- **Purchase Order** (Wholesale and Distribution): the distributor's order to a supplier for stock, raised from an awarded [Supplier Quote](../quote/supplier-quote.md), from open [Purchase Requisitions](../request/purchase-requisition.md), or directly from a supplier's price list; it may also be a drop-ship order delivered straight to a customer.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/wholesale-distribution.md](../../../../industry-patterns/wholesale-distribution.md#suppliers-and-purchase-orders) | Purchase Order |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Supplier Account](../../party/customer-account/supplier-account.md) | receives | Purchase Order | 1:M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |
| Purchase Order | contains | [Purchase Order Line](purchase-order-line.md) | 1:M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |
| [Supplier Quote](../quote/supplier-quote.md) | may become | Purchase Order | 1:0..M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |
| Purchase Order | receives | [Approval](../../case/decision/approval.md) | 1:M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |
| Purchase Order | uses | [Payment Terms](../../finance/invoice/payment-terms.md) | M:0..1 | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |

## Lifecycle

- **Draft → Pending Approval → Approved**: a purchase order whose value, supplier, or terms exceed the preparer's authority waits for approval; **Pending Approval → Rejected** (terminal) when refused.
- **Approved → Issued**: the order is sent to the supplier; from now on its lines are changed only by a new version.
- **Issued → Acknowledged**: the supplier confirms quantities, prices, and dates (or proposes changes, which make a new version to approve).
- **Acknowledged → Partially Received → Received**: [Goods Receipts](../../fulfillment/fulfillment/goods-receipt.md) record what arrives; receiving and invoicing progress are kept separately on the lines.
- **Received → Closed**: every line is received and invoiced, or its remainder is short-closed with a reason. Terminal.
- **Issued or Acknowledged → On Hold → previous state**: receipts and invoices against it are refused while held.
- **Draft, Approved, Issued, or Acknowledged → Cancelled**: nothing has been received; the supplier is told. Terminal.

## Operations

- draft
- approve
- issue
- acknowledge
- revise
- hold
- release-hold
- cancel
- close

## Integrity rules

1. A purchase order is issued only to a supplier whose [Supplier Account](../../party/customer-account/supplier-account.md) is approved and not on a hold that covers ordering.
2. A purchase order whose total, or any line's deviation from the supplier's quoted or listed price, exceeds the preparer's purchasing authority is issued only after [Approval](../../case/decision/approval.md) by a role that holds it; the approval records the version approved.
3. For each Product, the quantity ordered in the purchasing unit, converted to the stock unit, is at least the supplier's minimum order quantity and a multiple of its order increment where the supplier states one.
4. An issued purchase order is not edited in place: a change of quantity, price, date, or line is a new version that keeps the earlier one; a version that raises the value beyond the approved amount needs approval again.
5. A purchase order raised from a Supplier Quote keeps the quoted prices and terms; a different price on the order is a deviation that rule 2 governs.
6. A purchase order is cancelled only while nothing has been received against it; after a receipt its open remainder is short-closed instead.
7. Received quantity on a line never exceeds ordered quantity plus the receiving tolerance ([Purchase Order Line](purchase-order-line.md) rule 2); a held or closed purchase order accepts no receipt and no invoice.
