---
type: entity
title: "Product Order Item"
---

# Product Order Item

Subject: [Requests, Quotes, and Orders](../README.md). ABE: [Order](README.md).

Specializes: [Order Line](order-line.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

One action on one product within a [Product Order](product-order.md): add a new Product Instance from an Offering, modify, suspend, resume, or delete an existing one. Items of a bundle are linked to their parent item, and items can depend on other items.

Logical attributes: Order Item Identifier; Action (add, modify, suspend, resume, delete, no change); Item Status; Offering; Product Instance; Quantity; Requested Characteristics; Agreed Prices; Requested Start; Parent Item; Depends On; Place; Port-In Indicator; Point of No Return Reached; Cancellation Reason.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#product-order-item) | Product Order Item |
| TM Forum SID / Open API TMF622 | ProductOrderItem |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Product Order](product-order.md) | contains | Product Order Item | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| Product Order Item | decomposes into | [Service Order Item](../../network/service-order/service-order-item.md) | M:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| Product Order Item | creates or changes | [Product Instance](../../product/product-instance/product-instance.md) | M:1 | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| Product Order Item | raises | [Port Request](../../network/service-order/port-request.md) | 1:0..1 | [telecommunications](../../../../industry-patterns/telecommunications.md) |

## Lifecycle

- **Acknowledged → In Progress → Completed**: its service order items complete and its Product Instance is created or changed. Completed is terminal.
- **In Progress → Pending or Held**: as for the order, for this item only.
- **Acknowledged, In Progress, Pending, or Held → Cancelled**: cancelled before its point of no return. Terminal.
- **In Progress → Failed**: its service order items failed. Terminal.

## Operations

- validate
- decompose
- reach-point-of-no-return
- complete
- cancel
- fail

## Integrity rules

1. An add item names an Offering that is active for the customer's market, channel, and order date; a modify, suspend, resume, or delete item names the Product Instance it acts on.
2. The item keeps the prices and discounts agreed for it (from the quote or the offering at order date); they become the Product Instance's agreed prices on completion.
3. A child item of a bundle cannot complete before its parent's add item, and a parent's delete item cannot complete while a child remains that the order does not delete or re-home.
4. An item that depends on another (voice that needs a number port, broadband that needs access) starts only after that item reaches the state it depends on.
5. A port-in item raises one Port Request and completes only when the port is Completed; a rejected port leaves the item Pending until the customer corrects the details or cancels.
