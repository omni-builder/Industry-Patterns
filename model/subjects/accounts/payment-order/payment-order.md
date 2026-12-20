---
type: entity
title: "Payment Order"
---

# Payment Order

Subject: [Financial Accounts](../README.md). ABE: [Payment Order](README.md).

Specializes: [Financial Instruction](../financial-instruction/financial-instruction.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

A Financial Instruction to transfer money from a Payer to a Payee.

Logical attributes: Payment Order Identifier; Payment Type; Payment Scheme (instant, bulk or automated clearing, wire or real-time gross settlement, cheque, card); Payment Status; Initiated Time; Requested Execution Date; Payer; Payee; Amount; Currency; Charge Bearer; Purpose; Remittance Information; End-to-End Reference; Return Reason; Recall Status.

The Payment Order's status tracks the payer's instruction. How the payment travels between institutions is tracked separately on its [Clearing Items](clearing-item.md), and the discharge between institutions on its [Settlement](../../finance/payment/settlement.md). In ISO 20022 terms, the customer's initiation is a *pain.001* credit transfer initiation, the interbank transfer a *pacs.008*, a status report a *pacs.002*, and a recall request a *camt.056*.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#payment-order) | Payment Order |
| [BIAN 14.0.0](../../../../references/bian-14.0.0/README.md) service domain | Payment Order Initiation; Payment Rail |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Payment Order | has | [Payment Party](../../party/party/party-role.md) | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| Payment Order | produces | [Financial Transaction](../financial-instruction/financial-transaction.md) | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| Payment Order | exchanges through | [Clearing Item](clearing-item.md) | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| Payment Order | is screened by | [Screening Result](../due-diligence-case/screening-result.md) | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |

## Lifecycle

- **Initiated → Accepted**: validation, authority, funds, and limit checks pass and the payer's account is debited (or the debit is reserved).
- **Accepted → Held for Screening → Accepted**: a potential sanctions match holds the payment until it is dispositioned as a false positive.
- **Held for Screening → Blocked**: the match is confirmed; the funds are blocked or the payment rejected, as the sanctions regime requires. Terminal.
- **Accepted → Submitted**: it is sent to the clearing arrangement on its execution date.
- **Submitted → Completed**: the beneficiary's institution accepts it (and, for instant payments, credits the payee). Terminal.
- **Initiated or Accepted → Rejected or Cancelled**: it fails a check, or the payer cancels before submission. Terminal.
- **Submitted or Completed → Recalled**: the payer asks for the funds back and the beneficiary's institution returns them.
- **Completed → Returned**: the beneficiary's institution sends it back (unknown or closed account, unauthorized debit); the return is a new linked transaction. Terminal.

## Operations

- initiate
- accept
- screen
- submit
- complete
- cancel
- recall
- record-return

## Integrity rules

1. Every outbound payment is screened against the applicable sanctions lists before it is submitted, and every inbound payment before it is credited; a potential match holds it until dispositioned ([Screening Result](../due-diligence-case/screening-result.md)).
2. The execution date is the requested date if that is a business day and the order arrives before the scheme's cut-off; otherwise it is the next business day ([Business Day Calendar](../financial-institution/business-day-calendar.md)).
3. The payer may cancel until the order is submitted. After that only a recall is possible, which succeeds only when the beneficiary's institution returns the funds.
4. A return references the original payment and arrives within the scheme's limit for its reason (for example, for US automated clearing house debits, two banking days for most reasons and 60 calendar days for a consumer's unauthorized-debit claim); it produces a new transaction reversing the effect, and the original is not altered.
5. The payer and payee information the funds-transfer rules require travels with the payment (for example the US Travel Rule for transfers of $3,000 or more, and the EU Transfer of Funds Regulation for all transfers).
6. If clearing rejects a submitted order, the payer's debit is reversed on the same business date and the payer is told why.
