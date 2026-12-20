---
type: use-case
title: "Issue Claim Payment"
description: "Pay indemnity or expense on a claim exposure to the right payees, within reserve, limit and authority, eroding the reserve."
tags: [insurance, canonical-model, use-case]
---

# Issue Claim Payment

## Goal

Pay what is owed on an exposure (indemnity to the claimant or expense to a vendor) once, to every party with an interest, within the settlement, the limits and the payer's authority, and draw the reserve down by the same amount.

## Actors

Claim Adjuster (primary); Claims Supervisor (approver above authority); payee.

## Trigger

A settlement is accepted; an approved vendor invoice (appraiser, independent adjuster, defense counsel) arrives; or an undisputed partial or advance payment is due.

## Preconditions

The exposure is open. Its coverage position permits the payment: Accepted for indemnity (or Reserved Rights for undisputed amounts); any position for expense ([Claim Exposure](../loss-event/claim-exposure.md#integrity-rules) rule 3). The payee's identity is verified, and its taxpayer identification is on file when the payment is tax-reportable.

## Input

Exposure; cost category; payment type (partial or final); amount; payees; settlement or invoice reference.

## Context

Claims financials. Each payment is both a disbursement of cash ([Claim Payment](../../finance/payment/disbursement.md)) and a change to the exposure's reserve and the coverage's limits.

## Flow

1. Select the exposure, cost category, payment type, amount and payees.
2. Check that the amount is payable: within the settlement's Net Payable or the approved invoice ([Claim Settlement](../loss-event/claim-settlement.md#integrity-rules) rule 2), within the remaining per-person, per-occurrence and aggregate limits ([Coverage Term](../policy/coverage-term.md#integrity-rules) rules 1–2), and not a duplicate of an earlier payment to the same payee for the same exposure, amount and invoice.
3. Check the payees: a mortgagee, loss payee or lienholder of a damaged insured object, the claimant's attorney and any lien holder are named unless they have released their interest ([Insured Object](../policy/insured-object.md#integrity-rules) rule 1; Claim Settlement rule 6).
4. If the amount exceeds the reserve's outstanding, increase the reserve first — [Reserve.change](../loss-event/reserve.md#operations) ([Reserve](../loss-event/reserve.md#integrity-rules) rule 3), through [Change Reserve](change-reserve.md).
5. Check the payment against the payer's payment authority — [Authority Limit.check](../loss-event/authority-limit.md#operations) ([Authority Limit](../loss-event/authority-limit.md#integrity-rules) rules 1–2).
6. Issue the Claim Payment — [Claim Payment.issue](../../finance/payment/disbursement.md#operations) ([Disbursement](../../finance/payment/disbursement.md#integrity-rules) rules 1–2) — and erode the reserve by its amount — [Reserve.erode](../loss-event/reserve.md#operations) — recording the erosion that references the payment — [Reserve Transaction.record](../loss-event/reserve-transaction.md#operations) ([Reserve Transaction](../loss-event/reserve-transaction.md#integrity-rules) rule 4).
7. If the payment is final, set the reserve to zero and close the exposure when nothing else is pending — [Reserve.close](../loss-event/reserve.md#operations), [Claim Exposure.close](../loss-event/claim-exposure.md#operations) (Claim Exposure rule 7); close the claim when its last exposure closes — [Insurance Claim.close](../coverage/insurance-claim.md#operations) ([Insurance Claim](../coverage/insurance-claim.md#integrity-rules) rule 7).

## Alternatives / Conditions

1. **Above payment authority** (step 5): the payment waits for approval by someone whose limit covers it and who did not request it.
2. **Payee lacks taxpayer identification for a reportable payment** (preconditions): the payment is held until it is provided.
3. **Suspected duplicate** (step 2): the payment is held for review and released or cancelled with a reason.
4. **Payment voided or stopped after issue**: the erosion is reversed and the outstanding restored — [Reserve Transaction.reverse](../loss-event/reserve-transaction.md#operations) — reopening the reserve and exposure if they were closed — [Reserve.reopen](../loss-event/reserve.md#operations), [Claim Exposure.reopen](../loss-event/claim-exposure.md#operations). A replacement payment starts again at step 1.
5. **Expense paid while coverage is pending**: allowed for expense cost categories only (Claim Exposure rule 3).
6. **Claim closed**: the claim is reopened first — [Insurance Claim.reopen](../coverage/insurance-claim.md#operations) (Insurance Claim rule 7).

## Outcome

The payment is issued to the right payees and the exposure's reserve, paid to date and remaining limits reflect it.

## Output

Claim Payment; erosion Reserve Transaction; updated outstanding, paid to date and incurred.

## Postconditions

Paid to date + outstanding = incurred for the exposure and cost category; a recovery later received does not change this payment.

## Related Use Cases

Follows [Approve Settlement](approve-settlement.md); uses [Change Reserve](change-reserve.md); may lead to [Pursue Recovery](pursue-recovery.md).

## Invoked Entity Operations

[Reserve.change](../loss-event/reserve.md#operations); [Authority Limit.check](../loss-event/authority-limit.md#operations); [Reserve.erode](../loss-event/reserve.md#operations); [Reserve Transaction.record](../loss-event/reserve-transaction.md#operations); [Reserve Transaction.reverse](../loss-event/reserve-transaction.md#operations); [Reserve.close](../loss-event/reserve.md#operations); [Reserve.reopen](../loss-event/reserve.md#operations); [Claim Exposure.close](../loss-event/claim-exposure.md#operations); [Claim Exposure.reopen](../loss-event/claim-exposure.md#operations); [Insurance Claim.close](../coverage/insurance-claim.md#operations); [Insurance Claim.reopen](../coverage/insurance-claim.md#operations)

## Role definitions

- [Claim Adjuster, Claims Supervisor, Claimant, Service Provider](../../../../industry-patterns/behavior/insurance.md#insurance-roles)
