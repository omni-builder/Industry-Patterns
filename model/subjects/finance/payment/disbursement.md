---
type: entity
title: "Disbursement"
---

# Disbursement

Subject: [Billing and Payments](../README.md).

Specializes: [Payment](payment.md). Inherit its meaning; apply the refinements below in this context.

Also known as: Claim Payment (Insurance), Payout (E-Commerce).

## Definition and detail

A Payment the business makes out to a payee to discharge what it owes: a claim payment, a [Refund](refund.md), a payout, or another outbound settlement. It is approved before it is issued and can be voided or stopped after issue.

Logical attributes: Disbursement Identifier; Disbursement Type; Disbursement Status; Payee; Amount; Currency; Payment Method; Approved Date; Issued Date; Payment Reference; Payee Tax Identifier; Tax Reportable Indicator; Voided Date; Void Reason; Reissue Of.

### In industries

- **Payout** (E-Commerce): Money paid to a marketplace seller for its settled sales after commission, refunds, and chargebacks, released after a holding period that covers the return window. Attributes: Payout Identifier; Seller; Settlement; Amount; Currency; Paid At; Bank Account reference.
- **Claim Payment** (Insurance): A payment made to satisfy an approved benefit, expense, service, or [Claim Settlement](../../coverage/loss-event/claim-settlement.md), charged to a Claim Exposure and drawing down its Reserve. Attributes: Claim Payment Identifier; Payment Type; Payment Status; Requested Date; Approved Date; Issued Date; Amount; Currency; Payee; Payment Reference; Claim Exposure; Cost Category (indemnity or expense); Reserve Eroded; Void or Stop-Payment Date; Void or Stop-Payment Reason. A void or stop-payment of a Claim Payment reverses its erosion of the Reserve by an offsetting [Reserve Transaction](../../coverage/loss-event/reserve-transaction.md), and a reissue erodes it again.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/e-commerce.md](../../../../industry-patterns/e-commerce.md#settlement-and-seller-payouts) | Payout |
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#reserves-settlement-and-payment) | Claim Payment |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Claim Settlement](../../coverage/loss-event/claim-settlement.md) | produces | Claim Payment | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| [Claim Exposure](../../coverage/loss-event/claim-exposure.md) | is charged with | Claim Payment | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| Claim Payment | draws down through | [Reserve Transaction](../../coverage/loss-event/reserve-transaction.md) | 1:M | [insurance](../../../../industry-patterns/insurance.md) |

## Lifecycle

- **Requested → Approved**: a person whose payment authority covers the amount approves it; the payee and the amount owed are verified.
- **Approved → Issued**: the payment is sent (transfer, cheque, card credit) on its issue date.
- **Issued → Cleared**: the payee's bank pays it, or the transfer is confirmed. Terminal.
- **Issued → Voided or Stopped**: before it clears, it is cancelled (wrong payee or amount) or a stop-payment is placed (lost or stolen cheque).
- **Voided or Stopped → Reissued**: a replacement payment is approved and issued, referencing the original; the original stays on record.
- **Issued → Escheated**: a cheque stays uncashed past the unclaimed-property period, and the amount is reported and remitted to the authority. Terminal.

## Operations

- approve
- issue
- void
- stop-payment
- reissue

## Integrity rules

1. A disbursement is approved before it is issued, by a person other than the one who requested it, within that approver's payment authority.
2. A tax-reportable payment (for example a US payment reportable on Form 1099) is not issued until the payee's tax identifier is on file, or backup withholding is applied as the tax rules require.
3. A disbursement is voided or stopped only before it clears; afterwards, getting the money back from the payee is a separate recovery.
4. A reissue references the voided or stopped original and is for no more than the amount still owed; the original and the reissue are never both payable.
5. A cheque outstanding beyond the stale-date period the business sets (commonly 180 days) is voided and, if unclaimed, reported as unclaimed property; it is not written back to income.
