---
type: entity
title: "Product Order"
---

# Product Order

Subject: [Requests, Quotes, and Orders](../README.md). ABE: [Order](README.md).

Specializes: [Order](order.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

A customer's order to add, modify, move, suspend, resume, or disconnect products they have or want, expressed as actions on [Product Instances](../../product/product-instance/product-instance.md), and fulfilled by decomposing it into service and resource orders. The customer sees and tracks the Product Order; the service and resource orders behind it are the provider's.

Logical attributes: Product Order Identifier; Order Number; Order Type; Order Status; Order Date; Requested Start; Requested Completion; Expected Completion; Customer Account; Billing Account; Agreement; Quote; Channel; Priority; Point of No Return Reached; Revision.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#product-order) | Product Order |
| TM Forum SID / Open API TMF622 | Product Order |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Product Order | contains | [Product Order Item](product-order-item.md) | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |

## Lifecycle

Order states follow TM Forum TMF622 in business terms:

- **Draft → Submitted**: the order is captured and validated (customer, account, qualification, credit decision, required consents).
- **Submitted → Acknowledged**: the provider accepts it and commits a delivery date; **Submitted → Rejected** (terminal) with reasons when validation fails.
- **Acknowledged → In Progress**: decomposition into service and resource orders is done and the first work starts.
- **In Progress → Pending**: the order waits for the customer (appointment, information, site access, port authorization); **Held** when the provider stops it (credit, fraud, construction).
- **In Progress → Completed**: every item is completed. Terminal.
- **In Progress → Partial**: some items completed and the others failed or were cancelled with the customer's agreement. Terminal.
- **In Progress → Failed**: no item can be completed. Terminal.
- **Acknowledged, In Progress, Pending, or Held → Assessing Cancellation → Cancelled**: cancellation is accepted for every item before its point of no return. Terminal.

## Operations

- capture
- validate
- submit
- acknowledge
- decompose
- amend
- hold
- resume
- cancel
- complete
- fail

## Integrity rules

1. Before submission an order identifies the customer account, the billing account each new product will bill to, the agreement or offer terms, the requested dates, the channel, and for every add item a valid [Service Qualification](../../network/service-qualification/service-qualification.md) where the offering needs one.
2. Each item's action is consistent with the inventory: add creates a new Product Instance; modify, suspend, resume, and delete target an existing Product Instance of the same customer account that is not Terminated. A move is a modify of the place (or a delete at the old place and an add at the new one, when the offering cannot move); it keeps the number when the number can be kept at the new place.
3. Decomposition records, for every item, the service and resource order items that implement it; completing the order requires all of them completed or explicitly cancelled.
4. The order can be amended or cancelled in flight only for items that have not reached their point of no return (the first service order item that started provisioning, or a confirmed number port). An amendment creates a new revision of the order; items past the point of no return are completed and then changed by a follow-on order.
5. A credit decision is part of validation: an order that exceeds the customer's credit class (for example more lines or a higher device value than the class allows) is held for a deposit, a lower limit, or a manual decision, not submitted.
6. The order is Completed only when every item is completed; billing of each new or changed Product Instance starts from its own activation date, not from order completion.
