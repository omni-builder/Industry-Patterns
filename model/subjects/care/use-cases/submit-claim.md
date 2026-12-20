---
type: use-case
title: "Submit Claim"
description: "Submit a clean claim for signed, delivered services to the right Payer, in coverage order, within the Payer's timely-filing limit."
tags: [health-care, canonical-model, use-case]
---

# Submit Claim

## Goal

Get a claim that passes the Payer's front-end and adjudication edits on the first submission ("clean claim"), to the right Payer, before its timely-filing deadline.

## Actors

Billing Specialist (primary); the rendering Provider (signs notes, answers coding queries); the clearinghouse and Payer (external, acknowledge or reject).

## Trigger

Charges for a date of service are complete: the encounter or visit is signed and its charges are created; or the primary Payer's adjudication has been posted and a secondary coverage remains; or a corrected claim must replace one already accepted.

## Preconditions

Signed documentation and Charges for each service; verified coverage in its order; required authorization and referral numbers; rendering, billing and referring Provider NPIs.

## Input

Charges with service codes, modifiers, units and diagnoses; coverage billed and its order; Provider and facility details; authorization and referral numbers; for a secondary claim, the primary Payer's adjudication.

## Context

Clinics usually submit daily, in a batch per Payer, through a clearinghouse that applies the Payer's front-end edits. A claim rejected at the front end never entered adjudication and must be fixed and resent as an original; a claim the Payer accepted can only be changed by a replacement or void. The deadline is the Payer's timely-filing limit from the date of service (Medicare 12 months; commercial plans per contract, often 90 to 180 days).

## Flow

1. The system assembles a claim per Patient, Payer and claim form from the signed charges, one line per service code and date with its units ([Health Care Claim.assemble](../../coverage/coverage/health-care-claim.md#operations); [Claim Line.add](../../coverage/coverage/claim-line.md#operations)). *Rules:* [claim-line-must-trace-to-delivered-service](../rules/claim-line-must-trace-to-delivered-service.md).
2. The claim is scrubbed: coverage effective and in order, NPIs and enrollment, codes valid on the date, modifiers (for therapy GP, KX, CQ), correct-coding pairs, units within limits, diagnosis pointers, authorization and referral numbers, totals ([Health Care Claim.scrub](../../coverage/coverage/health-care-claim.md#operations); [Claim Line.validate](../../coverage/coverage/claim-line.md#operations)). *Rules:* [Health Care Claim](../../coverage/coverage/health-care-claim.md#integrity-rules) rules 1–6; [Claim Line](../../coverage/coverage/claim-line.md#integrity-rules) rules 2–5; [claim-totals-must-reconcile](../rules/claim-totals-must-reconcile.md).
3. The Billing Specialist resolves each edit: corrects data, queries the Provider about documentation or coding, or holds the claim with a reason.
4. The claim is submitted and kept as sent ([Health Care Claim.submit](../../coverage/coverage/health-care-claim.md#operations)). *Rules:* [Health Care Claim](../../coverage/coverage/health-care-claim.md#integrity-rules) rule 4 (timely filing).
5. The acknowledgment is recorded with the Payer claim control number ([Health Care Claim.record-acknowledgment](../../coverage/coverage/health-care-claim.md#operations)).

## Alternatives / Conditions

- 2a. A required authorization is missing or exhausted for a line: the line is held and the authorization coordinator is asked for an extension or retroactive approval; if none is possible the line is billed only where the Patient signed a financial agreement, otherwise written off with a reason.
- 2b. Medicare therapy charges exceed the annual threshold and the documentation supports necessity: the KX modifier is applied; if it does not, the therapist is queried before submission.
- 2c. The plan of care for a therapy visit is not yet certified: the claim is held until certification is received ([Therapy Plan of Care](../care-plan/therapy-plan-of-care.md#integrity-rules) rule 2).
- 4a. The deadline is within the period the business sets (for example 14 days): the claim is moved to the front of the queue; if the deadline has passed and no proof of timely earlier submission exists, the line is written off as provider liability.
- 5a. Rejected by the clearinghouse or Payer front end ([Health Care Claim.record-rejection](../../coverage/coverage/health-care-claim.md#operations)): the error is corrected and the claim submitted again as an original (flow resumes at step 2).
- 5b. Secondary claim: after [Post Remittance](post-remittance.md) posts the primary adjudication, the system creates the secondary claim with the primary's paid amounts and adjustments ([Health Care Claim.bill-secondary](../../coverage/coverage/health-care-claim.md#operations)), unless the primary forwarded it as a crossover.
- 5c. Correction after acceptance: a replacement claim referencing the original Payer claim control number is submitted ([Health Care Claim.replace](../../coverage/coverage/health-care-claim.md#operations)); a claim sent in error is voided ([Health Care Claim.void](../../coverage/coverage/health-care-claim.md#operations)). *Rules:* [Health Care Claim](../../coverage/coverage/health-care-claim.md#integrity-rules) rule 7.
- 5d. The Payer requests medical records: the notes for the dates requested, and no more, are sent within the Payer's deadline ([Health Care Claim.respond-to-records-request](../../coverage/coverage/health-care-claim.md#operations)). *Rules:* [minimum-necessary-access](../rules/minimum-necessary-access.md).

## Outcome

The claim is accepted into the Payer's adjudication, traceable to signed care, or held with a stated reason and owner.

## Output

Submitted claim as sent; acknowledgment or rejection; Payer claim control number; edits resolved.

## Postconditions

The claim awaits adjudication; its content as sent is kept unchanged.

## Related Use Cases

[Conduct Encounter](conduct-encounter.md) and [Record Therapy Visit and Derive Billable Units](record-therapy-visit.md) produce the charges; [Post Remittance](post-remittance.md) records the outcome; [Work Claim Denial](work-claim-denial.md) handles denials.

## Invoked Entity Operations

[Health Care Claim.assemble](../../coverage/coverage/health-care-claim.md#operations); [Health Care Claim.scrub](../../coverage/coverage/health-care-claim.md#operations); [Health Care Claim.submit](../../coverage/coverage/health-care-claim.md#operations); [Health Care Claim.record-acknowledgment](../../coverage/coverage/health-care-claim.md#operations); [Health Care Claim.record-rejection](../../coverage/coverage/health-care-claim.md#operations); [Health Care Claim.bill-secondary](../../coverage/coverage/health-care-claim.md#operations); [Health Care Claim.replace](../../coverage/coverage/health-care-claim.md#operations); [Health Care Claim.void](../../coverage/coverage/health-care-claim.md#operations); [Health Care Claim.respond-to-records-request](../../coverage/coverage/health-care-claim.md#operations); [Claim Line.add](../../coverage/coverage/claim-line.md#operations); [Claim Line.validate](../../coverage/coverage/claim-line.md#operations)

## Role definitions

- [Billing Specialist](../roles/billing-specialist.md)
- [Provider](../roles/provider.md)
