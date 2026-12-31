---
type: entity
title: "Supplier Invoice"
---

# Supplier Invoice

Subject: [Billing and Payments](../README.md).

Specializes: [Invoice](invoice.md). Inherit its meaning; apply the refinements below in this context.

Also known as: Purchase Invoice (Wholesale and Distribution); Bill.

## Definition and detail

An Invoice the business receives from a supplier, requesting settlement of goods or services the supplier provided. The business records it as received, checks it against what was ordered and received ([Invoice Match](invoice-match.md)), and, once approved, owes it as a [Payable](../../accounting/ledger-account/payable.md). A supplier credit note is the same document reducing what is owed.

Logical attributes: Supplier Invoice Identifier; Supplier Account; Supplier's Invoice Number; Supplier Invoice Date; Received Date; Posting Date; Due Date; Payment Terms; Currency; Exchange Rate; Subtotal; Tax Amount; Total Amount; Matching Policy (two-way, three-way); Match Status; Hold Reason; Release Date; Approval reference; Credit Note Of.

### In industries

- **Purchase Invoice** (Wholesale and Distribution): matched three-way for stocked goods (order, receipt, invoice) and two-way for services and freight; it clears the received-not-invoiced amount that the receipt recorded, and a price difference within tolerance adjusts the stock value or goes to a price-variance account.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/wholesale-distribution.md](../../../../industry-patterns/wholesale-distribution.md#supplier-invoices-and-payables) | Supplier Invoice |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Supplier Account](../../party/customer-account/supplier-account.md) | sends | Supplier Invoice | 1:M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |
| Supplier Invoice | is checked by | [Invoice Match](invoice-match.md) | 1:M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |
| Supplier Invoice | creates | [Payable](../../accounting/ledger-account/payable.md) | 1:1 | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |
| Supplier Invoice | is scheduled by | [Payment Instalment](payment-instalment.md) | 1:M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |

## Lifecycle

- **Received → Matching**: the invoice is recorded as the supplier issued it and checked against the purchase order and receipts.
- **Matching → Approved**: every line matches within tolerance, or a variance is accepted by a role authorized to accept it; the payable is recorded.
- **Matching → On Hold**: a line does not match (price, quantity, missing receipt), or the supplier's invoicing is on hold; **On Hold → Matching** when the cause is resolved (a receipt arrives, a credit note is received, a variance is accepted) or the release date passes.
- **Matching or On Hold → Rejected**: the invoice is not owed (duplicate, not ours, wrong entity) and is returned to the supplier. Terminal.
- **Approved → Partially Paid → Paid**: payments are allocated to it. Terminal when paid.
- **Approved → Credited**: the supplier's credit note reduces it.

## Operations

- record
- match
- hold
- release-hold
- approve
- reject
- record-credit

## Integrity rules

1. A supplier invoice is unique by supplier and supplier's invoice number: a second invoice from the same supplier with the same number is refused as a duplicate, whatever its date or fiscal year, unless it is that invoice's credit note.
2. It is approved for payment only when every line passes its [Invoice Match](invoice-match.md) under the supplier's matching policy, or the variance is accepted by a role whose authority covers its amount.
3. Under three-way matching, a line for stocked goods is approved only for quantity received and accepted, less quantity returned ([Purchase Order Line](../../request/order/purchase-order-line.md) rule 3); a line without a receipt stays on hold.
4. The due date follows the invoice's [Payment Terms](payment-terms.md) counted from the date the terms name (invoice date or receipt date); an earlier due date needs no approval, a later one is the supplier's offer and is kept.
5. A supplier invoice on hold, or from a supplier whose account is on a payment hold, is not scheduled for payment until released; a hold with a release date ends on that date.
6. Approval clears the received-not-invoiced amount of the matched receipt lines and records the [Payable](../../accounting/ledger-account/payable.md) for the invoice total.
