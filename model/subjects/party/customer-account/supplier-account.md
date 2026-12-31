---
type: entity
title: "Supplier Account"
---

# Supplier Account

Subject: [Parties and Roles](../README.md).

Also known as: Supplier (Wholesale and Distribution); Vendor.

## Definition and detail

The governed commercial relationship with a Party that supplies Products or Services; the counterpart of Customer Account.

Logical attributes: Supplier Account Identifier; Account Number; Supplier Party; Buying Legal Entity; Supplier Group; Account Status; Currency; Payment Terms; Matching Policy (two-way, three-way); Receiving Tolerance; Invoicing Tolerance; Lead Time; Hold Scope (ordering, receiving, invoicing, paying); Hold Reason; Hold Release Date; Performance Standing; Tax Registration; Remit-To.

### In industries

- **Supplier** (Wholesale and Distribution): a manufacturer or upstream distributor the business buys stock from, with its price lists, minimum order quantities, lead times, return terms, and performance standing (on-time delivery, quantity and quality accuracy) reviewed periodically.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/wholesale-distribution.md](../../../../industry-patterns/wholesale-distribution.md#suppliers-and-purchase-orders) | Supplier |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Party](../party/party.md) | has | Supplier Account | 1:M | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| Supplier Account | uses | [Payment Terms](../../finance/invoice/payment-terms.md) | M:0..1 | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |
| Supplier Account | receives | [Purchase Order](../../request/order/purchase-order.md) | 1:M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |
| Supplier Account | sends | [Supplier Invoice](../../finance/invoice/supplier-invoice.md) | 1:M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |
| Supplier Account | has | [Payable](../../accounting/ledger-account/payable.md) | 1:M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |

## Lifecycle

- **Prospective → Approved**: the business's supplier checks (identity, bank details, tax registration, terms) are complete; only an approved supplier is ordered from or paid.
- **Approved → On Hold → Approved**: a hold covers one or more scopes (ordering, receiving, invoicing, paying), with a reason and, optionally, a release date on which it ends by itself; a poor performance standing may place it.
- **Approved or On Hold → Blocked**: no new business at all (fraud, sanctions, quality failure) until a reviewer unblocks it.
- **Any → Closed**: nothing is open or owed. Terminal.

## Operations

- approve
- place-hold
- release-hold
- block
- close

## Integrity rules

1. A hold applies to exactly the scopes it names: an ordering hold refuses new purchase orders and invitations to quote; a receiving hold refuses goods receipts; an invoicing hold keeps supplier invoices on hold; a payment hold keeps payments from being scheduled. Returns to the supplier are never blocked by a hold.
2. A hold with a release date ends on that date without further action; a hold without one stays until released by a role allowed to release it.
3. A change to the supplier's bank details takes effect for payments only after it is verified with the supplier through a channel other than the one the change arrived by.
4. The supplier's matching policy and tolerances govern its invoices ([Invoice Match](../../finance/invoice/invoice-match.md) rule 1); without them the business defaults apply.
