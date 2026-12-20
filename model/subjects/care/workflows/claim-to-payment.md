---
type: workflow
title: "Claim To Payment"
description: "Turn signed, authorized services into a clean claim, post each payer's adjudication, bill secondary payers and the Patient, and work denials until every claim balances to zero."
tags: [health-care, canonical-model, workflow]
---

# Claim To Payment

## Purpose

Turn signed, authorized services into a clean claim, post each payer's adjudication, bill secondary payers and the Patient, and work denials until every claim balances to zero.

## Trigger

Charges from a signed Encounter, Therapy Visit or Service Delivery are released for billing. Coverage and authorization were checked before the service ([Patient Access To Care](patient-access-to-care.md)); this workflow re-checks them, it does not replace them.

## Participants / Roles

Billing Specialist; Payer Reviewer (external); Provider for documentation, corrections and clinical appeals; Patient or guarantor for the patient balance.

## Steps

1. [Submit Claim](../use-cases/submit-claim.md): assemble the claim for the primary payer, scrub it against coverage, authorization, coding and payer edits, and submit it within timely filing.
2. Record the acknowledgment or rejection; a rejected claim is corrected and resubmitted the same day where possible (see Submit Claim alternatives).
3. [Post Remittance](../use-cases/post-remittance.md): match the remittance to the claim, post payments and adjustments by group and reason code, and reconcile the deposit.
4. When a secondary coverage applies, bill it with the primary adjudication ([Submit Claim](../use-cases/submit-claim.md)), and post its remittance; Medicare crossovers are held so they are not billed twice.
5. [Work Claim Denial](../use-cases/work-claim-denial.md) for each denied or underpaid line: correct, appeal, rebill another party, transfer to the Patient where allowed, or write off with approval.
6. Bill the Patient the patient-responsibility amounts after the last payer; post the Patient's payments; close the claim when its balance is zero.

## Resulting States / Transitions

Claim: draft → scrubbed → submitted → accepted or rejected → adjudicated (paid, partially paid, denied) → secondary billed → closed; or replaced or voided. Denial: open → in progress → appealed or resubmitted → resolution pending → resolved → closed.

## Exceptions / Alternate Paths

Front-end rejection; Payer request for records (claim pended); remittance with no matching claim; takeback (reversal) of an earlier payment; underpayment against contract; timely filing about to expire; secondary payer denies for missing primary information; credit balance requiring a refund.

## Related Use Cases

Linked in the steps above; [Verify Eligibility And Benefits](../use-cases/verify-eligibility-and-benefits.md) and [Request Prior Authorization](../use-cases/request-prior-authorization.md) precede the service.

## Related Rules

- [coverage-must-be-effective-on-service-date](../rules/coverage-must-be-effective-on-service-date.md)
- [authorized-service-must-match-conditions](../rules/authorized-service-must-match-conditions.md)
- [claim-line-must-trace-to-delivered-service](../rules/claim-line-must-trace-to-delivered-service.md)
- [claim-totals-must-reconcile](../rules/claim-totals-must-reconcile.md)

## Role definitions

- [Billing Specialist](../roles/billing-specialist.md)
- [Payer Reviewer](../roles/payer-reviewer.md)
- [Provider](../roles/provider.md)
- [Patient](../roles/patient.md)
