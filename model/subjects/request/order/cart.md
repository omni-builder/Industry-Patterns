---
type: entity
title: "Cart"
---

# Cart

Subject: [Requests, Quotes, and Orders](../README.md). ABE: [Order](README.md).

Specializes: [Request](../request/request.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

A mutable collection of intended purchases that a Customer assembles before checkout. Prices, availability, taxes, and delivery options on a Cart are estimates; checkout validates them and converts the Cart into an Order.

Logical attributes: Cart Identifier; Cart Status; Created At; Updated At; Currency; Customer reference or Guest Session; Applied Promotion Codes; Expiration Date.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/e-commerce.md](../../../../industry-patterns/e-commerce.md#cart) | Cart |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Customer](../../party/party/customer.md) | owns | Cart | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| Cart | contains | [Cart Line](cart-line.md) | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| Cart | converts to | [Order](order.md) | 1:0..1 | [e-commerce](../../../../industry-patterns/e-commerce.md) |

## Lifecycle

- **Active → Checked Out**: checkout accepts it and creates the Order. Terminal.
- **Active → Merged**: a guest cart is merged into the customer's cart at sign-in. Terminal.
- **Active → Abandoned**: no activity for the abandonment period (default 24 hours, used for reminders); still recoverable.
- **Abandoned → Active**: the customer returns to it.
- **Active or Abandoned → Expired**: the retention period ends (default 30 days for guests, 90 days for signed-in customers). Terminal.

## Operations

- add-line
- change-line
- remove-line
- apply-promotion-code
- estimate
- check-out
- merge
- expire

## Integrity rules

1. A Cart converts into at most one Order, and is not changed after it is Checked Out.
2. Check-out reprices every line, revalidates promotion codes, recalculates tax for the ship-to address, and rechecks availability; if any amount or availability changed, the customer confirms the new values before the Order is submitted.
3. A Cart does not reserve stock; at most, a limited-release Offering may hold stock for a short checkout window (default 10 minutes) that lapses on its own.
4. A guest needs no account: at check-out the guest's email, addresses, and consents are captured on the Order. When a guest signs in, the guest cart is merged into the customer's cart, adding quantities up to the Offering's maximum per order.
