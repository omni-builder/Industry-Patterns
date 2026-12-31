---
type: entity
title: "Dispute"
---

# Dispute

Subject: [Cases and Decisions](../README.md).

Also known as: Commercial Dispute (Crane Rental), Dispute (Financial Services), Chargeback (E-Commerce), Billing Dispute (Telecommunications).

## Definition and detail

A disagreement raised by a Party about an obligation, charge, transaction, or decision, managed until it is upheld, settled, or withdrawn. Examples are a customer disputing an invoice, a cardholder chargeback, and a claimant contesting a claim decision.

Logical attributes: Dispute Identifier; Dispute Type; Dispute Status; Opened Date; Raised By; Disputed Item; Disputed Amount; Currency; Reason; Evidence; Resolution.

### In industries

- **Chargeback** (E-Commerce): A cardholder's dispute of an order payment raised through the card issuer (reason codes such as item not received, not as described, fraud). The issuer takes the funds back first; the merchant must accept or represent with evidence (proof of delivery, matching address, 3-D Secure authentication, refund already issued) before the scheme deadline, and a second cycle may follow. Attributes: Chargeback Identifier; Order Payment; Reason Code; Amount; Currency; Received At; Response Due At; Evidence; Outcome.
- **Billing Dispute** (Telecommunications): A customer challenge to charges on a bill. The disputed amount is excluded from dunning while the dispute is open, and a resolution in the customer's favour is an adjustment on the next bill. Attributes: Dispute Identifier; Billing Account; Invoice; Disputed Charges; Disputed Amount; Reason; Opened Date; Resolution; Adjustment reference.
- **Commercial Dispute** (Crane Rental): A Customer challenge concerning scope, time, condition, responsibility, rate, charge, damage, or Invoice. Attributes: Dispute Identifier; Dispute Type; Status; Opened Date; Customer; Job Order; Invoice; Disputed Amount; Reason; Evidence; Resolution.
- **Dispute** (Financial Services): A formal challenge to a Transaction, fee, balance, service, or decision; a card chargeback is a Dispute raised through the card scheme. Attributes: Dispute Identifier; Dispute Type; Dispute Status; Opened Date; Customer; Account; Transaction; Disputed Amount; Currency; Reason; Resolution.
- **Transaction Dispute** (Financial Services): A customer claim that a specific card charge, electronic transfer, or direct debit was unauthorized or wrong, handled under regulatory and card-scheme deadlines with provisional credit: see [Transaction Dispute](../../accounts/financial-instruction/transaction-dispute.md).

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/e-commerce.md](../../../../industry-patterns/e-commerce.md#chargebacks) | Chargeback |
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#billing-and-payments) | Billing Dispute |
| [industry-patterns/crane-rental-orchestration.md](../../../../industry-patterns/crane-rental-orchestration.md#billing-and-payment) | Commercial Dispute |
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#statements-servicing-and-disputes) | Dispute |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Chargeback | disputes | [Order Payment](../../request/order/order-payment.md) | M:1 | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| [Transaction](../../accounts/financial-instruction/financial-transaction.md) | may be challenged by | Dispute | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| Dispute | may produce | [Adjustment](../../finance/invoice/adjustment.md) | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |

## Lifecycle

- **Opened → Under Review**: the disputed item and amount are identified and evidence is requested.
- **Under Review → Upheld**: the dispute is accepted in full or in part; an adjustment or credit is raised for the upheld amount.
- **Under Review → Rejected**: the original charge or decision stands, with the reason given to the raising party.
- **Upheld or Rejected → Closed**: the outcome is applied and communicated; terminal.
- **Opened or Under Review → Withdrawn**: the raising party withdraws it; terminal.

## Operations

- open
- request-evidence
- uphold
- reject
- withdraw
- close

## Integrity rules

1. A Dispute identifies the disputed item and the disputed amount; the disputed amount cannot exceed the amount of the item.
2. While a Dispute is open, collection of the disputed amount is suspended; the undisputed remainder stays due on its original terms.
3. An upheld Dispute is settled by an adjustment or credit that references it; the original invoice or transaction is not changed.
