---
type: entity
title: "Supplier Quote"
---

# Supplier Quote

Subject: [Requests, Quotes, and Orders](../README.md).

Specializes: [Quote](quote.md). Inherit its meaning; apply the refinements below in this context.

Also known as: Supplier Quotation (Wholesale and Distribution).

## Definition and detail

A Quote the business receives from a supplier: the prices, quantities, lead times, and terms on which the supplier offers to supply, valid until an expiration date. The supplier is the quoting party and the business the party that may accept, by awarding it and placing a [Purchase Order](../order/purchase-order.md).

Logical attributes: Supplier Quote Identifier; Supplier's Quote Number; Supplier Account; Request for Quotation reference; Received Date; Expiration Date; Currency; Lines (Product; Quantity; Unit; Unit Price; Lead Time; Minimum Order Quantity); Delivery Terms; Payment Terms; Award Status.

### In industries

- **Supplier Quotation** (Wholesale and Distribution): compared line by line with the other suppliers' answers to the same request, on landed price (price plus expected freight and duty), lead time, and the supplier's standing.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/wholesale-distribution.md](../../../../industry-patterns/wholesale-distribution.md#suppliers-and-purchase-orders) | Supplier Quote |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Request for Quotation](request-for-quotation.md) | receives | Supplier Quote | 1:M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |
| Supplier Quote | may become | [Purchase Order](../order/purchase-order.md) | 1:0..M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |

## Lifecycle

- **Received → Under Evaluation**: it is recorded as the supplier sent it.
- **Under Evaluation → Awarded** (wholly or for some lines) or **Declined**, with the reason. Declined is terminal.
- **Received, Under Evaluation, or Awarded → Expired**: its expiration date passes; an expired quote can no longer be ordered from. Terminal.

## Operations

- record
- evaluate
- award
- decline
- expire

## Integrity rules

1. A supplier quote is recorded exactly as received; a supplier's revision is a new version and the earlier one is superseded.
2. A purchase order is raised from a supplier quote only on or before its expiration date, and at its quoted prices and terms (see [Purchase Order](../order/purchase-order.md) rule 5).
3. An award to a supplier other than the lowest landed price for the line records the reason (lead time, quality, standing, minimum order quantity).
