---
type: use-case
title: "Resolve Transaction Dispute"
description: "Investigate a customer's claim about a card or electronic transaction within the regulatory and scheme deadlines."
tags: [financial-services, canonical-model, use-case]
---

# Resolve Transaction Dispute

## Goal

Decide a customer's claim that a transaction on their Account was unauthorized or wrong within the regulation's deadlines, crediting them provisionally when the investigation takes longer, and recover the money through the card scheme where the rules allow.

## Actors

Customer; Dispute Analyst; card scheme and acquirer (external).

## Trigger

A customer reports, orally or in writing, an error on a card or electronic transaction: a charge they did not make, a duplicate, a wrong amount, goods not received, a cancelled subscription still charged, cash not dispensed.

## Preconditions

The transaction is booked on the customer's Account. The customer is authenticated.

## Input

Transaction; claim type; amount disputed; date the customer learned of a loss or theft, if any; customer statement and evidence (receipts, cancellation confirmation, merchant correspondence).

## Context

A consumer debit card shows a 640.00 online purchase the customer says they did not make, reported 12 days after the statement was sent. The account was opened 6 months ago. US Regulation E applies to the customer side; the card scheme's rules apply to the chargeback.

## Flow

1. Record the claim with the date notice was received, and set the investigation and provisional-credit due dates: [Transaction Dispute.open](../financial-instruction/transaction-dispute.md#operations). Enforces [Transaction Dispute](../financial-instruction/transaction-dispute.md) rules 1–2: 10 business days to resolve or credit, 45 days to resolve.
2. If the card may be compromised, block it and reissue (a restriction on the card, not on the Account).
3. If the investigation will not be complete within 10 business days, credit the disputed amount provisionally and tell the customer: [Transaction Dispute.grant-provisional-credit](../financial-instruction/transaction-dispute.md#operations). The credit is a provisional Adjustment linked to the dispute (rule 4): [Adjustment.apply](../../finance/invoice/adjustment.md#operations); [Adjustment](../../finance/invoice/adjustment.md#integrity-rules) rule 5.
4. Submit a chargeback to the card scheme with the reason code and documents, within the scheme time limit: [Transaction Dispute.submit-chargeback](../financial-instruction/transaction-dispute.md#operations); the chargeback travels as a [Clearing Item](../payment-order/clearing-item.md) ([Clearing Item.submit](../payment-order/clearing-item.md#operations)). Enforces rule 5 and Clearing Item rule 3.
5. Record the acquirer's response if it represents the transaction with evidence: [Transaction Dispute.record-representment](../financial-instruction/transaction-dispute.md#operations).
6. Calculate the customer's liability from the dates of discovery and notice, and decide the claim: [Transaction Dispute.decide](../financial-instruction/transaction-dispute.md#operations). Enforces rules 3 and 6. In the example, notice within 60 days of the statement and no lost card: liability 0.00; resolved for the customer, and the provisional credit becomes final.
7. Notify the customer of the decision, with the right to the documents relied on.

## Alternatives / Conditions

1. **Resolved within 10 business days** (step 3): no provisional credit; the correction, if any, is credited directly.
2. **Decision against the customer** (step 6): give written notice of the reason and the reversal date, honor checks and preauthorized payments for 5 business days, then reverse the provisional credit: [Transaction Dispute.reverse-provisional-credit](../financial-instruction/transaction-dispute.md#operations); [Adjustment.reverse](../../finance/invoice/adjustment.md#operations) (rule 4; Adjustment rule 4).
3. **Lost or stolen card reported late** (step 6): liability up to 50.00 if reported within 2 business days of discovery, up to 500.00 after that, unlimited for transfers after 60 days from the statement (rule 3).
4. **Chargeback lost or out of time** (step 5): the customer's outcome still follows the regulatory decision; the loss is the institution's (rule 5).
5. **Credit card**: Regulation Z billing-error rules apply instead: acknowledge within 30 days, resolve within two billing cycles and no more than 90 days, and do not collect the disputed amount meanwhile.
6. **Customer withdraws the claim**: [Transaction Dispute.withdraw](../financial-instruction/transaction-dispute.md#operations); any provisional credit is reversed with notice.
7. **Pattern of fraud across customers**: refer to financial crime ([Investigate Monitoring Alert](investigate-monitoring-alert.md)).

## Outcome

The claim is decided within the deadlines; the customer's account reflects the decision; the scheme recovery is pursued or closed.

## Output

Dispute decision and reason; final or reversed provisional credit; chargeback reference and outcome; customer notices.

## Postconditions

The original transaction is unchanged; all corrections are linked Adjustments and transactions. The dispute record keeps the dates that prove the deadlines were met.

## Related Use Cases

[Post Transaction](post-transaction.md); [Investigate Monitoring Alert](investigate-monitoring-alert.md).

## Invoked Entity Operations

[Transaction Dispute.open](../financial-instruction/transaction-dispute.md#operations); [Transaction Dispute.grant-provisional-credit](../financial-instruction/transaction-dispute.md#operations); [Transaction Dispute.submit-chargeback](../financial-instruction/transaction-dispute.md#operations); [Transaction Dispute.record-representment](../financial-instruction/transaction-dispute.md#operations); [Transaction Dispute.decide](../financial-instruction/transaction-dispute.md#operations); [Transaction Dispute.reverse-provisional-credit](../financial-instruction/transaction-dispute.md#operations); [Transaction Dispute.withdraw](../financial-instruction/transaction-dispute.md#operations); [Clearing Item.submit](../payment-order/clearing-item.md#operations); [Adjustment.apply](../../finance/invoice/adjustment.md#operations); [Adjustment.reverse](../../finance/invoice/adjustment.md#operations)
