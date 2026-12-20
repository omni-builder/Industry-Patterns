---
type: use-case
title: "Post Remittance"
description: "Reconcile a Payer's remittance to the deposit, post each claim adjudication and its adjustments, move patient responsibility to the next payer or the guarantor, and open denials."
tags: [health-care, canonical-model, use-case]
---

# Post Remittance

## Goal

Every dollar a Payer paid, and every dollar it did not, is explained on the patient accounts: payments applied to claim lines, contractual amounts written off, patient responsibility moved on, denials opened, and the remittance reconciled to the bank.

## Actors

Billing Specialist or payment poster (primary); the Payer (external, sends the remittance and the payment); the bank (external, deposit).

## Trigger

An electronic remittance arrives, a paper remittance or payer check is received, or an electronic payment appears in the bank without its remittance.

## Preconditions

The claims on the remittance were submitted by this organization; the organization's fee schedules for the Payer are recorded.

## Input

[Remittance Advice](../claim-adjudication/remittance-advice.md): payment amount, method, trace number, claim adjudications with line decisions, adjustments with group and reason codes, remark codes, provider-level adjustments; the bank deposit.

## Context

One remittance pays many claims for many Patients, and one claim can be paid, reversed and paid again on later remittances. Posting is done daily per Payer; most lines post automatically, and the work is in the exceptions: unmatched claims, adjudications that do not balance, recoupments, underpayments, and denials. Patient balances are billed only after every Payer that may pay has adjudicated.

## Flow

1. The remittance is received and checked for duplicates and payee ([Remittance Advice.receive](../claim-adjudication/remittance-advice.md#operations)). *Rules:* [Remittance Advice](../claim-adjudication/remittance-advice.md#integrity-rules) rules 1 and 3.
2. It is reconciled to the bank deposit by trace number and amount ([Remittance Advice.reconcile-deposit](../claim-adjudication/remittance-advice.md#operations)). *Rules:* [Remittance Advice](../claim-adjudication/remittance-advice.md#integrity-rules) rule 2.
3. Each claim adjudication is received and matched to its claim and lines ([Claim Adjudication.receive](../claim-adjudication/claim-adjudication.md#operations); [Claim Adjudication.match-to-claim](../claim-adjudication/claim-adjudication.md#operations)). *Rules:* [Claim Adjudication](../claim-adjudication/claim-adjudication.md#integrity-rules) rules 1 and 4.
4. Each adjustment is recorded and categorized by group and reason ([Claim Adjustment.record](../claim-adjudication/claim-adjustment.md#operations); [Claim Adjustment.categorize](../claim-adjudication/claim-adjustment.md#operations)). *Rules:* [Claim Adjustment](../claim-adjudication/claim-adjustment.md#integrity-rules) rules 1, 3 and 4.
5. The adjudication is posted: payments to the claim lines, CO amounts written off as contractual adjustments, PR amounts moved to patient responsibility ([Claim Adjudication.post](../claim-adjudication/claim-adjudication.md#operations); [Claim Adjustment.post](../claim-adjudication/claim-adjustment.md#operations)), and the claim's adjudication recorded ([Health Care Claim.record-adjudication](../../coverage/coverage/health-care-claim.md#operations)). *Rules:* [Claim Adjudication](../claim-adjudication/claim-adjudication.md#integrity-rules) rule 2; [Claim Adjustment](../claim-adjudication/claim-adjustment.md#integrity-rules) rule 2; [claim-totals-must-reconcile](../rules/claim-totals-must-reconcile.md).
6. For each claim, the remaining balance goes to the next Payer in order (a secondary claim, see [Submit Claim](submit-claim.md) 5b), or, when no Payer remains, to the guarantor's patient balance for the next [Patient Statement](../../finance/invoice/invoice.md); a claim with no balance is closed ([Health Care Claim.close](../../coverage/coverage/health-care-claim.md#operations)). *Rules:* [Health Care Claim](../../coverage/coverage/health-care-claim.md#integrity-rules) rules 2 and 8; [Claim Adjudication](../claim-adjudication/claim-adjudication.md#integrity-rules) rule 5.
7. Denied, reduced and underpaid lines open [Claim Denials](../claim-adjudication/claim-denial.md) ([Claim Denial.open](../claim-adjudication/claim-denial.md#operations)). *Rules:* [Claim Denial](../claim-adjudication/claim-denial.md#integrity-rules) rule 1; [Claim Adjudication](../claim-adjudication/claim-adjudication.md#integrity-rules) rule 6.
8. When every adjudication is posted or parked, the remittance is posted and, with nothing left in suspense, closed ([Remittance Advice.post](../claim-adjudication/remittance-advice.md#operations); [Remittance Advice.close](../claim-adjudication/remittance-advice.md#operations)).

## Alternatives / Conditions

- 2a. Payment without remittance, or remittance without payment: the item stays open and the Payer is contacted after the period the business sets; nothing is posted until both are present (except a non-payment remittance).
- 3a. No claim matches: the adjudication is parked as unmatched with its money in suspense on the remittance; the poster searches by Patient, date and amount (a recent patient merge or a member identifier correction is the usual cause) and matches it later. *Rules:* [Remittance Advice](../claim-adjudication/remittance-advice.md#integrity-rules) rule 5.
- 3b. The adjudication does not balance: it is held for review ([Claim Adjudication.hold](../claim-adjudication/claim-adjudication.md#operations)) and the Payer is contacted.
- 5a. Reversal of a previous payment: the reversal is posted against the original adjudication with opposite amounts ([Claim Adjudication.reverse](../claim-adjudication/claim-adjudication.md#operations)); the corrected adjudication that follows is posted as new. *Rules:* [Claim Adjudication](../claim-adjudication/claim-adjudication.md#integrity-rules) rule 3.
- 5b. The Payer paid a different code, modifier or number of units than billed: posted as returned, flagged, and opened as a denial if it reduces payment.
- 8a. Provider-level adjustment recovering an earlier overpayment: posted against the claim it names; interest posted as interest. *Rules:* [Remittance Advice](../claim-adjudication/remittance-advice.md#integrity-rules) rule 4.

## Outcome

The remittance is reconciled and posted; each claim's balance is with the right party; every denial and underpayment is open as work.

## Output

Posted payments and adjustments; patient-responsibility transfers; secondary claims queued; Claim Denials opened; remittance status.

## Postconditions

Account balances, insurance balances and patient balances agree with the remittances posted; nothing is billed to a Patient that a Payer assigned to the provider (group CO).

## Related Use Cases

[Submit Claim](submit-claim.md) precedes it and follows it for secondary claims; [Work Claim Denial](work-claim-denial.md) works what it opens.

## Invoked Entity Operations

[Remittance Advice.receive](../claim-adjudication/remittance-advice.md#operations); [Remittance Advice.reconcile-deposit](../claim-adjudication/remittance-advice.md#operations); [Remittance Advice.post](../claim-adjudication/remittance-advice.md#operations); [Remittance Advice.close](../claim-adjudication/remittance-advice.md#operations); [Claim Adjudication.receive](../claim-adjudication/claim-adjudication.md#operations); [Claim Adjudication.match-to-claim](../claim-adjudication/claim-adjudication.md#operations); [Claim Adjudication.post](../claim-adjudication/claim-adjudication.md#operations); [Claim Adjudication.hold](../claim-adjudication/claim-adjudication.md#operations); [Claim Adjudication.reverse](../claim-adjudication/claim-adjudication.md#operations); [Claim Adjustment.record](../claim-adjudication/claim-adjustment.md#operations); [Claim Adjustment.categorize](../claim-adjudication/claim-adjustment.md#operations); [Claim Adjustment.post](../claim-adjudication/claim-adjustment.md#operations); [Health Care Claim.record-adjudication](../../coverage/coverage/health-care-claim.md#operations); [Health Care Claim.close](../../coverage/coverage/health-care-claim.md#operations); [Claim Denial.open](../claim-adjudication/claim-denial.md#operations)

## Role definitions

- [Billing Specialist](../roles/billing-specialist.md)
