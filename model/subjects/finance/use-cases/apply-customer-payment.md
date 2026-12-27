---
type: use-case
title: "Apply Customer Payment"
description: "Record a business customer's payment, allocate it to the invoices and instalments it pays as remitted, take earned early-payment discounts, hold any remainder on account, and release credit holds it clears."
tags: [wholesale-distribution, canonical-model, use-case]
---

# Apply Customer Payment

## Goal

Apply each customer payment to the right invoices so that receivables, ageing, credit exposure, and any credit hold reflect what the customer has actually paid.

## Actors

Cash application clerk (for the Distributor); Customer; Bank.

## Trigger

A payment from a customer is received (bank transfer, cheque, card), usually with a remittance advice.

## Preconditions

The customer has open invoices or an order requiring payment in advance.

## Input

Payment amount, date, reference; remittance advice listing invoices.

## Context

Acme Builders pays 9,604 eight days after its invoice of 9,800, on terms 2% 10 days net 30; its other order is on credit hold.

## Flow

1. Record the payment with its bank reference: [Payment.receive](../payment/payment.md#operations).
2. Allocate it as remitted to the invoice: 9,604 settles the instalment of 9,800 because it was paid within the discount period, and the 196 discount is taken: [Payment.allocate](../payment/payment.md#operations); [Payment Instalment.apply-payment](../invoice/payment-instalment.md#operations). Enforces [Payment](../payment/payment.md#integrity-rules) rules 1–2 and [Payment Instalment](../invoice/payment-instalment.md#integrity-rules) rules 3–4.
3. Account for it: bank debited, receivable credited, discount allowed recorded: [Journal Entry.post](../../accounting/journal-entry/journal-entry.md#operations). Enforces [Receivable](../../accounting/ledger-account/receivable.md#integrity-rules) rule 1.
4. Re-check the customer's credit; exposure is back within the limit, so the credit hold is released and the held order can be released to the warehouse: [Customer Account.check-credit](../../party/customer-account/customer-account.md#operations); [Customer Account.release-credit-hold](../../party/customer-account/customer-account.md#operations); [Order.release-hold](../../request/order/order.md#operations). Enforces [Customer Account](../../party/customer-account/customer-account.md#integrity-rules) rule 2.

## Alternatives / Conditions

1. **No remittance advice**: the payment is allocated to the oldest open instalments first (Payment rule 2).
2. **Overpayment or unmatched amount**: the remainder stays on account as a credit for the customer, reported, never dropped (Payment rule 1).
3. **Discount taken late**: a deduction after the discount deadline is not allowed; the shortfall remains open on the invoice (Payment Instalment rule 3).
4. **Payment applied wrongly**: [Payment.reallocate](../payment/payment.md#operations), keeping both allocations with the reason (Payment rule 3).
5. **Payment returned by the bank**: [Payment.return](../payment/payment.md#operations); the invoices are due again and credit exposure rises (Payment rule 4).

## Outcome

The invoice is paid and the customer's credit restored.

## Output

Payment and its allocations; journal entry; released credit hold.

## Postconditions

Open receivables, ageing, and credit exposure reflect the payment; the invoice is Paid.

## Related Use Cases

[Invoice Delivered Goods](invoice-delivered-goods.md); [Accept Customer Order](../../request/use-cases/accept-customer-order.md).

## Invoked Entity Operations

[Payment.receive](../payment/payment.md#operations); [Payment.allocate](../payment/payment.md#operations); [Payment Instalment.apply-payment](../invoice/payment-instalment.md#operations); [Journal Entry.post](../../accounting/journal-entry/journal-entry.md#operations); [Customer Account.check-credit](../../party/customer-account/customer-account.md#operations); [Customer Account.release-credit-hold](../../party/customer-account/customer-account.md#operations); [Order.release-hold](../../request/order/order.md#operations); [Payment.reallocate](../payment/payment.md#operations); [Payment.return](../payment/payment.md#operations)
