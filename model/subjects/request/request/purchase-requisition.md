---
type: entity
title: "Purchase Requisition"
---

# Purchase Requisition

Subject: [Requests, Quotes, and Orders](../README.md).

Specializes: [Request](request.md). Inherit its meaning; apply the refinements below in this context.

Also known as: Material Request (Wholesale and Distribution).

## Definition and detail

An internal request to obtain Products or Services: to buy them, or to move them from another location, by a needed-by date. It states the need, not the supplier or price; purchasing turns it into [Purchase Order Lines](../order/purchase-order-line.md) or a transfer.

Logical attributes: Requisition Identifier; Requisition Number; Requisition Type (purchase, transfer); Requisition Status; Requested By; Origin (manual, replenishment policy, customer order shortage); Product; Quantity; Unit; Needed-By Date; Requesting Location; Source Location (for a transfer); Approval reference; Quantity Ordered or Transferred.

### In industries

- **Material Request** (Wholesale and Distribution): raised by a buyer or warehouse, or automatically when a [Replenishment Policy](../../resource/inventory-item/replenishment-policy.md) finds projected stock below its reorder point; it counts as requested quantity in projected availability until ordered or closed.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/wholesale-distribution.md](../../../../industry-patterns/wholesale-distribution.md#purchase-requisition) | Purchase Requisition |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Replenishment Policy](../../resource/inventory-item/replenishment-policy.md) | raises | Purchase Requisition | 1:M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |
| Purchase Requisition | is sourced through | [Request for Quotation](../quote/request-for-quotation.md) | M:M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |
| [Purchase Order Line](../order/purchase-order-line.md) | satisfies | Purchase Requisition | M:M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |

## Lifecycle

- **Draft → Submitted → Approved**: approval is needed where the business's purchasing policy requires it (above a value, or for non-stock purchases); **Submitted → Rejected** (terminal).
- **Approved → Partially Ordered → Ordered**: purchase order lines (or transfers) cover its quantity. Terminal when fully covered.
- **Approved or Partially Ordered → Closed**: the remaining need is withdrawn with a reason. Terminal.

## Operations

- raise
- approve
- reject
- convert
- close

## Integrity rules

1. The quantity ordered or transferred against a requisition never exceeds the quantity requested, unless purchasing records a reason (a supplier's minimum order quantity or pack size).
2. A requisition raised by a replenishment policy records the policy and the projected quantity that triggered it; while it is open, the same policy raises no second requisition for the same Product and location.
3. An open requisition counts in projected availability as requested quantity; ordering moves that quantity to on-order, and closing removes it.
