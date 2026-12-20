---
type: entity
title: "Clearing Item"
---

# Clearing Item

Subject: [Financial Accounts](../README.md). ABE: [Payment Order](README.md).

## Definition and detail

A claim, message, or item exchanged through a payment, cheque, card, securities, or other clearing arrangement.

Logical attributes: Clearing Item Identifier; Clearing Scheme; Item Type (payment, return, presentment, chargeback, representment); Item Status; Clearing Cycle; Submitted Time; Clearing Date; Amount; Currency; Network Reference; Original Item; Reason Code.

In card schemes, the merchant's acquirer presents a clearing record for each authorized purchase; the issuer matches it to the authorization and posts the transaction. Chargebacks and representments in a [Transaction Dispute](../financial-instruction/transaction-dispute.md) travel through the same clearing as items that reference the original.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#clearing-item) | Clearing Item |
| [BIAN 14.0.0](../../../../references/bian-14.0.0/README.md) service domain | Card Clearing; Cheque Processing; Trade Clearing |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Payment Order](payment-order.md) | exchanges through | Clearing Item | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| Clearing Item | resolves through | [Settlement](../../finance/payment/settlement.md) | M:1 | [financial-services](../../../../industry-patterns/financial-services.md) |
| [Transaction Dispute](../financial-instruction/transaction-dispute.md) | is presented as | Clearing Item | 1:0..M | [financial-services](../../../../industry-patterns/financial-services.md) |
| [Reconciliation](../../finance/payment/reconciliation.md) | compares | Clearing Item | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |

## Lifecycle

- **Created → Submitted**: the item is sent in a clearing cycle.
- **Submitted → Accepted or Rejected**: the scheme or receiving institution accepts it, or rejects it for format, account, or limit reasons. Rejected is terminal.
- **Accepted → Cleared**: the cycle closes and the item is included in the participants' positions.
- **Cleared → Settled**: the [Settlement](../../finance/payment/settlement.md) that includes it is final. Terminal.
- **Cleared or Settled → Returned**: a return, chargeback, or reversal item that references it is accepted.

## Operations

- submit
- accept
- reject
- clear
- return

## Integrity rules

1. Each item belongs to exactly one clearing cycle and is included in exactly one Settlement.
2. An item is final only when its Settlement is final. Crediting a customer before that is a credit at the institution's risk, unless the scheme guarantees finality at acceptance (as instant payment schemes do).
3. A return or chargeback item references the original and is accepted only within the scheme's time limit for its reason code.
4. An item whose network reference matches one already received in the same scheme is refused as a duplicate.
5. A card presentment is matched to its authorization by authorization code and trace data; a presentment with no matching authorization is posted, but checked for fraud and for the scheme's rules on unauthorized presentments.
