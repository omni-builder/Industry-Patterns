---
type: entity
title: "Payment Terms"
---

# Payment Terms

Subject: [Billing and Payments](../README.md).

## Definition and detail

The agreed basis on which an invoice falls due: one or more instalments, each a portion of the total due a stated number of days or months after a base date (invoice date, receipt date, end of month), with any early-payment discount. Payment terms are named and reused (net 30, 2/10 net 30, 50% in advance and 50% net 30) and are agreed with a customer or a supplier, or on a single order.

Logical attributes: Payment Terms Identifier; Name; Status; Base Date (invoice date, delivery or receipt date, end of month); Instalment Definitions (Sequence; Portion Percent; Due After Days or Months; Discount Percent; Discount Within Days); Late Charge Policy reference; Effective From; Effective Through.

### In industries

- **Payment Terms** (Wholesale and Distribution): set on the customer and supplier accounts and copied to each order; credit customers commonly buy on net 30 or 60, and early-payment discounts are common with suppliers.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/wholesale-distribution.md](../../../../industry-patterns/wholesale-distribution.md#customer-invoicing-and-payment) | Payment Terms |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Payment Terms | produces | [Payment Instalment](payment-instalment.md) | 1:M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |
| [Customer Account](../../party/customer-account/customer-account.md) | uses | Payment Terms | M:0..1 | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |
| [Supplier Account](../../party/customer-account/supplier-account.md) | uses | Payment Terms | M:0..1 | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |

## Lifecycle

- **Draft → Active**: approved for use; **Active → Retired**: no new order or invoice may use it; existing invoices keep it. Terminal.

## Operations

- define
- activate
- retire

## Integrity rules

1. The portions of its instalments add up to exactly 100 percent.
2. Terms are copied onto the order or invoice when it is accepted or issued; a later change to the named terms does not change invoices already issued.
3. Terms on an order or invoice that are longer than the account's agreed terms are accepted only by a credit authority (for a customer) or as the supplier's own offer (for a supplier); shorter terms need no approval.
4. Agreed terms are part of the customer's or supplier's [Agreement Terms](../../agreement/agreement/agreement-term.md) where a framework agreement exists.
