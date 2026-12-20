---
type: use-case
title: "Handle Chargeback"
description: "Record a card chargeback against the order payment, decide whether to accept or contest it, submit evidence before the deadline, and record the outcome."
tags: [e-commerce, canonical-model, use-case]
---

# Handle Chargeback

## Goal

Respond to every chargeback before the card network's deadline, contest it with compelling evidence when the merchant fulfilled the order correctly, accept it quickly when not, and keep the order's payment, refund, and fraud records consistent.

## Actors

Payment Operations (Merchant); Fraud Analyst; Payment Provider or acquirer (external); card issuer (external); Customer (cardholder).

## Trigger

The payment provider reports a chargeback (or a pre-dispute inquiry) on a captured card payment.

## Preconditions

The Order Payment was captured on the order. The provider's report gives the reason code, amount, and response deadline.

## Input

Chargeback notice: reason code, amount, currency, case reference, response deadline; the order, shipments, tracking and delivery evidence, customer communications, earlier refunds, fraud screening results.

## Context

The jacket from the check-out example (78.00 captured on the card) is charged back 40 days later with reason "item not received". The carrier recorded delivery to a safe place with a photo. The acquirer allows 20 days to respond.

## Flow

1. Record the chargeback against the Order Payment: the disputed amount is no longer refundable on that payment: [Order Payment.record-chargeback](../order/order-payment.md#operations). Enforces [Order Payment](../order/order-payment.md#integrity-rules) rule 7.
2. Open a dispute case for the chargeback with its deadline: [Dispute.open](../../case/case/dispute.md#operations). Enforces [Dispute](../../case/case/dispute.md#integrity-rules) rule 1 (the amount cannot exceed the captured amount).
3. Check for an earlier refund of the same line; none was issued.
4. Gather evidence: delivery event with time, safe-place photo, and address matching the order ([Delivery](../../fulfillment/fulfillment/delivery.md#integrity-rules) rules 1–2), the order confirmation, and the customer's account history: [Dispute.request-evidence](../../case/case/dispute.md#operations).
5. Decide to contest, and submit the representment with the evidence before the deadline.
6. The issuer decides for the merchant; the chargeback is reversed and the money returns: [Order Payment.reverse-chargeback](../order/order-payment.md#operations); close the dispute: [Dispute.reject](../../case/case/dispute.md#operations); [Dispute.close](../../case/case/dispute.md#operations).

## Alternatives / Conditions

1. **Refund already issued before the chargeback** (step 3): contest with the refund as evidence; the customer must not be credited twice (rule 7).
2. **Merchant cannot prove fulfillment** (step 4): accept the chargeback; the dispute is upheld: [Dispute.uphold](../../case/case/dispute.md#operations); the lost amount and the chargeback fee are recorded as a loss.
3. **Issuer decides for the cardholder** (step 6): the chargeback stands; record the loss and close the dispute.
4. **Fraud reason code** (card not authorized by the cardholder): the Fraud Analyst reviews related orders (same device, address, or card) and records a decision on them ([Decision.decide](../../case/decision/decision.md#operations)); a chargeback on a payment authenticated with strong customer authentication shifts the liability to the issuer.
5. **Pre-dispute inquiry**: answering with evidence or refunding at this stage avoids the chargeback and its fee; a refund issued now is to the original tender: [Order Payment.refund](../order/order-payment.md#operations).
6. **Deadline missed**: the chargeback is lost by default; the miss is recorded.

## Outcome

The chargeback is contested with evidence or accepted before its deadline, and the Order Payment's captured, refunded, and charged-back amounts are consistent.

## Output

Dispute case with evidence and decision; representment; chargeback outcome; loss record where lost.

## Postconditions

Refunded plus charged-back amount on the Order Payment does not exceed captured amount. The dispute keeps the dates showing the deadline was met.

## Related Use Cases

[Authorize and Capture Payment](authorize-and-capture-payment.md); [Process Return and Refund](../../fulfillment/use-cases/process-return-and-refund.md).

## Invoked Entity Operations

[Order Payment.record-chargeback](../order/order-payment.md#operations); [Dispute.open](../../case/case/dispute.md#operations); [Dispute.request-evidence](../../case/case/dispute.md#operations); [Order Payment.reverse-chargeback](../order/order-payment.md#operations); [Dispute.reject](../../case/case/dispute.md#operations); [Dispute.close](../../case/case/dispute.md#operations); [Dispute.uphold](../../case/case/dispute.md#operations); [Decision.decide](../../case/decision/decision.md#operations); [Order Payment.refund](../order/order-payment.md#operations)
