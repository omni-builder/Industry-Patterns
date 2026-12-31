---
type: entity
title: "Invoice Match"
---

# Invoice Match

Subject: [Billing and Payments](../README.md).

Also known as: Three-Way Match (Wholesale and Distribution).

## Definition and detail

The comparison of one [Supplier Invoice](supplier-invoice.md) line with what was ordered ([Purchase Order Line](../../request/order/purchase-order-line.md)) and, under three-way matching, with what was received ([Goods Receipt Lines](../../fulfillment/fulfillment/goods-receipt-line.md)), giving the quantity and price variances and whether they are within tolerance.

Logical attributes: Match Identifier; Supplier Invoice Line; Purchase Order Line; Goods Receipt Lines; Matching Policy; Quantity Invoiced; Quantity Received Net of Returns; Quantity Variance; Invoiced Unit Price; Ordered Unit Price; Price Variance; Amount Variance; Tolerance Applied; Match Result (matched, within tolerance, variance, missing receipt); Variance Accepted By; Variance Reason.

### In industries

- **Three-Way Match** (Wholesale and Distribution): the standard control on stock purchases; services, freight, and utilities are matched two-way against the order or approved directly.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/wholesale-distribution.md](../../../../industry-patterns/wholesale-distribution.md#supplier-invoices-and-payables) | Invoice Match |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Supplier Invoice](supplier-invoice.md) | is checked by | Invoice Match | 1:M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |
| Invoice Match | compares | [Purchase Order Line](../../request/order/purchase-order-line.md) | M:1 | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |
| Invoice Match | compares | [Goods Receipt Line](../../fulfillment/fulfillment/goods-receipt-line.md) | M:M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |

## Lifecycle

- **Open → Matched**: quantity and price agree within tolerance.
- **Open → Variance → Accepted**: an authorized role accepts the variance with a reason; or **Variance → Resolved** when a receipt, a credit note, or a corrected invoice removes it.

## Operations

- match
- accept-variance
- resolve

## Integrity rules

1. The matching policy is the supplier's, or the Product category's where stated; the business default is three-way for stocked goods and two-way otherwise.
2. Quantity variance = quantity invoiced − (quantity received and accepted − quantity returned) under three-way matching, or − quantity ordered under two-way; price variance = (invoiced unit price − ordered unit price) × quantity invoiced, both in the stock unit.
3. Tolerances are stated separately for quantity (percent) and for price (percent and an absolute amount per line, whichever is smaller); a Product or supplier tolerance may be stricter than the default, including zero.
4. A variance outside tolerance is accepted only by a role whose authority covers its amount, recorded with the reason; the accepted price variance is recorded against the stock still on hand from that receipt or, for stock already issued, as a purchase price variance.
5. The same receipt quantity is matched to at most one invoice line; together, the matches of a receipt line never exceed its accepted quantity less returns.
