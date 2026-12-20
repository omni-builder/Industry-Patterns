---
type: entity
title: "Transaction Dispute"
---

# Transaction Dispute

Subject: [Financial Accounts](../README.md). ABE: [Financial Instruction](README.md).

Specializes: [Dispute](../../case/case/dispute.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

A customer's claim that a [Financial Transaction](financial-transaction.md) on their Account was unauthorized, wrong, or not as agreed (a card charge, an electronic transfer, a direct debit), handled under deadlines that regulation and the payment scheme set, usually with provisional credit while it is investigated.

Logical attributes: Dispute Identifier; Claim Type (unauthorized, wrong amount, duplicate, not received, not as described, cancelled recurring payment, cash not dispensed); Transaction; Account; Disputed Amount; Currency; Notice Received Date; Statement Date; Loss or Theft Discovered Date; Provisional Credit Amount; Provisional Credit Date; Investigation Due Date; Scheme Reason Code; Chargeback Reference; Chargeback Stage (chargeback, representment, pre-arbitration, arbitration); Customer Liability Amount; Decision; Decision Date; Customer Notice Date.

Two clocks run at once. The **regulatory clock** runs between the institution and its customer (for example US Regulation E for electronic fund transfers, and the Regulation Z billing-error rules for credit cards). The **scheme clock** runs between the card issuer and the merchant's acquirer: chargeback, representment, pre-arbitration, arbitration, each with its own time limit. The customer's outcome follows the regulatory decision, not the chargeback outcome.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#transaction-dispute) | Transaction Dispute |
| [BIAN 14.0.0](../../../../references/bian-14.0.0/README.md) service domain | Card Case; Customer Case |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Transaction Dispute | grants | [Adjustment](../../finance/invoice/adjustment.md) | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| Transaction Dispute | is presented as | [Clearing Item](../payment-order/clearing-item.md) | 1:0..M | [financial-services](../../../../industry-patterns/financial-services.md) |

## Lifecycle

- **Received → Under Investigation**: the claim is recorded with the date notice was received; the investigation and provisional-credit due dates are set from it.
- **Under Investigation → Provisionally Credited**: the investigation will not finish within the initial period, so the disputed amount is credited provisionally as an [Adjustment](../../finance/invoice/adjustment.md).
- **Under Investigation or Provisionally Credited → Charged Back**: the issuer submits a chargeback to the card scheme, as a [Clearing Item](../payment-order/clearing-item.md), with its reason code.
- **Charged Back → Represented**: the acquirer contests it with evidence; the issuer accepts the representment or escalates to pre-arbitration and arbitration.
- **→ Resolved for Customer**: the error is confirmed; any provisional credit becomes final, or the correction is credited.
- **→ Resolved against Customer**: no error is found (or only part of the amount); the provisional credit is reversed after the required notice.
- **→ Withdrawn**: the customer withdraws the claim.

Resolved for Customer, Resolved against Customer, and Withdrawn are terminal.

## Operations

- open
- grant-provisional-credit
- submit-chargeback
- record-representment
- decide
- reverse-provisional-credit
- withdraw

## Integrity rules

1. The investigation clock starts on the date the institution receives notice, oral or written. Under US Regulation E, for example, the institution resolves within 10 business days, or credits the account provisionally within 10 business days and resolves within 45 calendar days; new accounts (the first 30 days), point-of-sale, and foreign-initiated transfers get 20 business days and 90 calendar days.
2. A claim is in time if notice arrives within the period the regulation sets after the statement showing the transaction (60 days under Regulation E and Regulation Z). A late claim is still investigated under the scheme rules, but the customer's protections are limited to those the regulation keeps.
3. The customer's liability for an unauthorized transaction is calculated from the dates of discovery and notice and never exceeds the regulatory cap: under Regulation E, $50 if a lost or stolen access device is reported within 2 business days of discovery, up to $500 otherwise, and unlimited for transfers after 60 days from the statement; under Regulation Z, $50 for an unauthorized credit-card charge.
4. Provisional credit is posted as an Adjustment linked to the dispute and the transaction, and is available to the customer. It is reversed only after a decision against the customer, with written notice of the reason and the reversal date; under Regulation E, the institution honors checks and preauthorized payments for 5 business days after that notice without fees for the reversed amount.
5. A chargeback is submitted within the scheme's time limit for its reason code (commonly 120 days from the transaction's processing date) with the required documents; a lost or late chargeback does not reduce what the regulation entitles the customer to.
6. A decision records the evidence and the reason; the customer may ask for the documents it relied on.
