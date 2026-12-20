---
type: entity
title: "Remittance Advice"
---

# Remittance Advice

Subject: [Health Care](../README.md). ABE: [Claim Adjudication](README.md).

Also known as: Remittance Advice (Physical Therapy).

## Definition and detail

A Payer's statement to a payee Provider that accompanies one payment, or announces that no payment is made, and lists every [Claim Adjudication](claim-adjudication.md) the payment covers together with any provider-level adjustments. One payment typically settles many claims for many Patients, and one claim may appear on several remittances over time (payment, reversal, corrected payment), so the remittance, not the individual claim, is what reconciles to the bank deposit.

Logical attributes: Remittance Identifier; Payer; Payee (billing Provider, its NPI and tax identifier); Payment Method (electronic funds transfer, check, virtual card, non-payment); Payment Trace Number; Payment Amount; Payment Date; Production Date; Provider-Level Adjustments (reason, reference, amount; for example an overpayment recovery or interest); Received Date; Deposit reference; Status.

### In industries

- **Remittance Advice** (Health Care): Usually received electronically as an X12 835 electronic remittance advice (ERA) matched to an EFT by its trace number; paper remittance and payer portal downloads remain common for small payers, workers' compensation and auto carriers. The Patient's counterpart, the explanation of benefits, is not a provider remittance.
- **Remittance Advice** (Physical Therapy): A clinic usually receives weekly remittances from Medicare and each commercial payer; most of its posting work is unit reductions, therapy-threshold (KX) denials and patient-responsibility transfers.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#remittance-advice) | Remittance Advice |
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#remittance-advice) | Remittance Advice |
| X12 835 (standard) | Health Care Claim Payment/Advice; Financial Information (BPR); Reassociation Trace Number (TRN); Provider Adjustment (PLB) |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Remittance Advice | reports | [Adjudication](claim-adjudication.md) | 1:1..M | [health-care](../../../../industry-patterns/health-care.md) |
| Remittance Advice | explains | [Payment](../../finance/payment/payment.md) | 1:0..1 | [health-care](../../../../industry-patterns/health-care.md) |
| Remittance Advice | explains | [Payment](../../finance/payment/payment.md) | 1:0..1 | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |

## Lifecycle

- **Received → Reconciled**: the remittance is matched to the bank deposit or check with the same trace number and amount (a non-payment remittance needs no deposit).
- **Reconciled → Posted**: every adjudication on it is posted, held, or parked as unmatched with its amount in suspense.
- **Posted → Closed**: no adjudication remains held or unmatched and the suspense amount is zero.
- **Received → Rejected**: the payee is not this organization or the remittance duplicates one already received; terminal.
- A deposit without a remittance, or a remittance without a deposit, stays open and is followed up with the Payer after the period the business sets (commonly 10 business days).

## Operations

- receive
- reconcile-deposit
- post
- close

## Integrity rules

1. The payment amount equals the sum of the claim paid amounts less the provider-level adjustments; a remittance that does not balance is not posted.
2. A remittance is posted only after it is reconciled to a deposit, check or card payment with the same trace number and amount, except a non-payment remittance.
3. A remittance with the same Payer and payment trace number as one already received is refused as a duplicate.
4. A provider-level adjustment that recovers an earlier overpayment is posted against the claim it names, reversing that claim's payment, not written off against the claims on this remittance; interest paid by the Payer is posted as interest, not as claim payment.
5. Money for an unmatched adjudication stays in suspense on the remittance; it is never applied to another claim or Patient to make the remittance close.
