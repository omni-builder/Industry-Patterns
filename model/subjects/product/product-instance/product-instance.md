---
type: entity
title: "Product Instance"
---

# Product Instance

Subject: [Products, Offerings, and Prices](../README.md). ABE: [Product Instance](README.md).

## Definition and detail

One Product a customer has, sold under an [Offering](../offering/offering.md): the individual instance with the characteristics chosen, the prices and discounts agreed, its place or device, and its own status and dates, which later orders change, suspend, or end. A bundle is a Product Instance that contains other Product Instances.

Logical attributes: Product Instance Identifier; Offering; Product Version; Customer Account; Billing Account; Status; Ordered Date; Start Date; Termination Date; Chosen Characteristics; Agreed Prices; Commitment End; Parent Product Instance; Place.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#product-instance) | Product Instance |
| TM Forum SID / Open API TMF637 | Product (Product Inventory) |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Subscription](../../agreement/agreement/subscription.md) | includes | Product Instance | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| Product Instance | instantiates | [Product Offering](../offering/offering.md) | M:1 | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| Product Instance | contains | Product Instance | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| [Product Order Item](../../request/order/product-order-item.md) | creates or changes | Product Instance | M:1 | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| Product Instance | is realized by | [Customer-Facing Service](../../network/service-instance/customer-facing-service.md) | M:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |

## Lifecycle

- **Pending Active → Active**: the customer-facing services that realize it are activated (or the customer accepts the service); billing starts.
- **Pending Active → Aborted**: the order that created it is cancelled before activation. Terminal; nothing is billed.
- **Active → Suspended → Active**: use is suspended at the customer's request, for non-payment, or for fraud, and later resumed.
- **Active or Suspended → Pending Terminate → Terminated**: a delete order item completes; billing stops on the termination date. Terminal.

## Operations

- create
- activate
- change
- suspend
- resume
- terminate
- abort

## Integrity rules

1. A Product Instance is created only by an add [Product Order Item](../../request/order/product-order-item.md), changed only by a modify item, and ended only by a delete item; direct edits to its characteristics or prices are refused.
2. It keeps the prices, discounts, and Offering version accepted on the order until a later order or a notified price change replaces them; a catalog price change alone does not alter it.
3. Recurring charges run from the Start Date to the Termination Date. A start, stop, or price change inside a billing period is prorated by the policy of the [Price](../offering/price.md) (default: daily, by actual days in the period).
4. Terminating before the Commitment End raises the early termination charge stated by the agreement's commitment (for example the remaining monthly charges, or a declining fee), unless the termination reason waives it (provider fault, regulatory right to exit after a price rise, death of the account holder).
5. The children of a bundle belong to the same customer account; terminating the parent terminates the children in the same order unless the order re-homes them to another parent or to stand-alone offerings.
6. A Product Instance suspended for non-payment keeps charging its recurring price unless the offering states a reduced suspension rate; a customer-requested suspension charges the suspension fee and is limited to the offering's maximum period (default 90 days a year).
