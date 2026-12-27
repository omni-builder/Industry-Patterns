---
type: use-case
title: "Invoice Delivered Goods"
description: "Invoice a business customer for delivered quantities at the order's accepted prices, schedule the amount due by its payment terms, and record the receivable."
tags: [wholesale-distribution, canonical-model, use-case]
---

# Invoice Delivered Goods

## Goal

Bill the customer once, correctly, for what was delivered, at the prices and terms accepted on the order, so that the receivable and its due dates are right and the order's invoicing progress matches its deliveries.

## Actors

Billing clerk (for the Distributor); Customer (accounts payable).

## Trigger

Deliveries are recorded ([Pick and Ship Customer Order](../../fulfillment/use-cases/pick-and-ship-customer-order.md)); or the invoicing cycle for consolidated customers comes due.

## Preconditions

The order lines have delivered quantity not yet invoiced; the order's terms invoice after delivery.

## Input

Delivered-not-invoiced order lines; accepted prices, discounts, and tax; payment terms; customer purchase order number.

## Context

Acme Builders' delivery of 400 boxes of screws and 8 pallets of plasterboard, on terms 2% 10 days, net 30, invoiced the day after delivery.

## Flow

1. Draft the invoice for the delivered quantities at the accepted prices, quoting the customer's purchase order number: [Invoice.draft](../invoice/invoice.md#operations). Enforces [Order Line](../../request/order/order-line.md#integrity-rules) rules 4 and 6.
2. Record the invoiced quantities and amounts on the order lines: [Order Line.record-invoicing](../../request/order/order-line.md#operations). Enforces Order Line rule 6 and [Order](../../request/order/order.md#integrity-rules) rule 10.
3. Schedule the amount due from the payment terms: one instalment of 100% due in 30 days, with a 2% discount if paid within 10: [Payment Instalment.schedule](../invoice/payment-instalment.md#operations). Enforces [Payment Instalment](../invoice/payment-instalment.md#integrity-rules) rule 1 and [Payment Terms](../invoice/payment-terms.md#integrity-rules) rule 2.
4. Issue the invoice with its number; from now on its amounts do not change: [Invoice.issue](../invoice/invoice.md#operations). Enforces [Invoice](../invoice/invoice.md#integrity-rules) rules 1–3.
5. Account for it: receivable debited, revenue and tax credited: [Journal Entry.post](../../accounting/journal-entry/journal-entry.md#operations). Enforces [Journal Entry](../../accounting/journal-entry/journal-entry.md#integrity-rules) rule 1 and [Receivable](../../accounting/ledger-account/receivable.md#integrity-rules) rule 1.
6. When every line is both delivered and invoiced, or short-closed, complete the order: [Order.complete](../../request/order/order.md#operations).

## Alternatives / Conditions

1. **Consolidated invoicing**: all of a customer's deliveries in the period are invoiced together, each line still tracing to its order and delivery.
2. **Advance invoicing**: where the order's terms require payment before delivery, the invoice is issued at acceptance and delivery later reduces delivered-not-invoiced to zero (Order Line rule 6).
3. **Price or quantity error after issue**: a credit note and, where needed, a corrected invoice: [Invoice.credit](../invoice/invoice.md#operations); [Invoice.rebill](../invoice/invoice.md#operations). Enforces Invoice rules 1 and 4.
4. **Invoicing without an order** (counter sale to a credit customer): credit is checked before issue ([Customer Account.check-credit](../../party/customer-account/customer-account.md#operations)).

## Outcome

The customer has an issued invoice for exactly what was delivered, due on its terms.

## Output

Issued invoice; payment instalments; revenue journal entry.

## Postconditions

The receivable equals the invoice total; credit exposure moves from delivered-not-invoiced to receivables; the order's invoiced quantities equal its delivered quantities.

## Related Use Cases

[Pick and Ship Customer Order](../../fulfillment/use-cases/pick-and-ship-customer-order.md); [Apply Customer Payment](apply-customer-payment.md).

## Invoked Entity Operations

[Invoice.draft](../invoice/invoice.md#operations); [Order Line.record-invoicing](../../request/order/order-line.md#operations); [Payment Instalment.schedule](../invoice/payment-instalment.md#operations); [Invoice.issue](../invoice/invoice.md#operations); [Journal Entry.post](../../accounting/journal-entry/journal-entry.md#operations); [Order.complete](../../request/order/order.md#operations); [Invoice.credit](../invoice/invoice.md#operations); [Invoice.rebill](../invoice/invoice.md#operations); [Customer Account.check-credit](../../party/customer-account/customer-account.md#operations)
