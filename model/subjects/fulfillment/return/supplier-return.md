---
type: entity
title: "Supplier Return"
---

# Supplier Return

Subject: [Fulfillment and Logistics](../README.md).

Specializes: [Return](return.md). Inherit its meaning; apply the refinements below in this context.

Also known as: Purchase Return (Wholesale and Distribution).

## Definition and detail

A Return in which the business is the customer: goods it received from a supplier sent back to that supplier, because they were rejected at receipt, found defective, wrongly supplied, or returnable under the supplier's terms (overstock, seasonal), with the credit expected in return.

Logical attributes: Supplier Return Identifier; Return Number; Supplier Account; Supplier's Return Authorization Number; Return Status; Return Reason; Goods Receipt references; Lines (Product; Quantity; Lot or Serial; Source Location; Return Value); Shipped At; Credit Expected; Supplier Credit Note reference.

### In industries

- **Purchase Return** (Wholesale and Distribution): shipped against the supplier's return authorization; the supplier's credit note is matched to it like an invoice, in reverse.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/wholesale-distribution.md](../../../../industry-patterns/wholesale-distribution.md#supplier-return) | Supplier Return |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Supplier Return | refers to | [Goods Receipt Line](../fulfillment/goods-receipt-line.md) | M:M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |
| [Supplier Account](../../party/customer-account/supplier-account.md) | authorizes | Supplier Return | 1:M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |

## Lifecycle

- **Requested → Authorized**: the supplier issues its return authorization (or its terms allow returns without one).
- **Authorized → Shipped**: the goods leave the business's location; the stock is issued at the cost at which it was received.
- **Shipped → Credited**: the supplier's credit note is received and matched to the return. Terminal.
- **Shipped → Disputed → Credited**: the supplier refuses or reduces the credit; the difference is claimed or written off with approval.
- **Requested or Authorized → Cancelled**. Terminal.

## Operations

- request
- authorize
- ship
- record-credit
- dispute
- cancel

## Integrity rules

1. Returned quantity of a receipt line never exceeds the quantity received on it less quantity already returned (the [Return](return.md) rule 1 read from the business's side).
2. The goods are issued from stock at the value at which that receipt placed them; where they were moved after receipt, the return draws on the stock the receipt created, wherever it now is.
3. A return of goods already invoiced expects a supplier credit note; a return of goods not yet invoiced reduces the quantity the supplier may invoice instead.
4. A return is shipped only with the supplier's authorization number where the supplier requires one.
