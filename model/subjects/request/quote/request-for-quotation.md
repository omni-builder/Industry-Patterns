---
type: entity
title: "Request for Quotation"
---

# Request for Quotation

Subject: [Requests, Quotes, and Orders](../README.md).

Specializes: [Request](../request/request.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

The business's invitation to one or more suppliers to quote for stated Products or Services, quantities, and delivery dates by a response deadline, so that their [Supplier Quotes](supplier-quote.md) can be compared and the purchase awarded.

Logical attributes: RFQ Identifier; RFQ Number; RFQ Status; Issued Date; Response Deadline; Invited Suppliers; Products; Quantities; Units; Required Dates; Delivery Location; Terms Requested; Purchase Requisition references.

### In industries

- **Request for Quotation** (Wholesale and Distribution): sent for new items, large or irregular quantities, or a periodic re-tender of a supplier's prices; routine replenishment of listed items is ordered directly from the supplier's price list.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/wholesale-distribution.md](../../../../industry-patterns/wholesale-distribution.md#suppliers-and-purchase-orders) | Request for Quotation |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Purchase Requisition](../request/purchase-requisition.md) | is sourced through | Request for Quotation | M:M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |
| Request for Quotation | invites | [Supplier Account](../../party/customer-account/supplier-account.md) | M:M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |
| Request for Quotation | receives | [Supplier Quote](supplier-quote.md) | 1:M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |

## Lifecycle

- **Draft → Issued**: the invitation is sent to every invited supplier at the same time with the same content.
- **Issued → Closed**: the response deadline passes or every invited supplier has answered; quotes are then compared and awarded. Terminal.
- **Draft or Issued → Cancelled**: the need is withdrawn; invited suppliers are told. Terminal.

## Operations

- issue
- close
- cancel

## Integrity rules

1. Every invited supplier receives the same specification, quantities, and deadline; a clarification given to one is sent to all.
2. Quotes are not compared before the response deadline unless every invited supplier has answered.
3. Only suppliers whose [Supplier Account](../../party/customer-account/supplier-account.md) is not on a hold that covers ordering are invited.
