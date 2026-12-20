---
type: use-case
title: "Work Claim Denial"
description: "Find the cause of a denied or underpaid claim line and resolve it before its deadline: corrected claim, appeal, billing another party, or write-off."
tags: [health-care, canonical-model, use-case]
---

# Work Claim Denial

## Goal

Recover what the Payer should pay, or bill it to the party that should, before the corrected-claim and appeal deadlines pass; and record why the denial happened so it can be prevented.

## Actors

Billing Specialist or denial analyst (primary); the rendering Provider (documentation, clinical appeal letter, peer-to-peer); revenue-cycle manager (approves write-offs above the threshold); the Payer (external).

## Trigger

[Post Remittance](post-remittance.md) opened a [Claim Denial](../claim-adjudication/claim-denial.md), a claim was rejected as unprocessable, an underpayment was detected, or a prior authorization was denied and care has already been, or must be, provided.

## Preconditions

The denial is linked to its claim, lines and adjudication, with its reason and remark codes and computed deadlines.

## Input

Claim as submitted; adjudication with adjustments and remark codes; documentation for the dates of service; coverage and authorization records; the Payer's appeal rules.

## Context

Denials are worked in queues by Payer, category and days left before the deadline, highest amounts first. A large share are preventable (eligibility, authorization, coding, missing information) and are fixed with a corrected claim; medical-necessity denials need a clinical appeal. Medicare's first appeal level (redetermination) must be filed within 120 days of receiving the initial determination; commercial deadlines come from the payer contract.

## Flow

1. The denial is assigned to an owner by category and deadline ([Claim Denial.assign](../claim-adjudication/claim-denial.md#operations)). *Rules:* [Claim Denial](../claim-adjudication/claim-denial.md#integrity-rules) rule 2.
2. The owner finds the root cause from the reason and remark codes, the claim as sent, and the record (for example coverage terminated, authorization missing, modifier missing, units above the Payer's limit, documentation not received).
3. The owner chooses the resolution:
   - a correctable error: a replacement claim is submitted ([Claim Denial.resubmit-corrected-claim](../claim-adjudication/claim-denial.md#operations); [Health Care Claim.replace](../../coverage/coverage/health-care-claim.md#operations)). *Rules:* [Health Care Claim](../../coverage/coverage/health-care-claim.md#integrity-rules) rules 4 and 7.
   - a decision the clinic disputes: an [Appeal](../claim-adjudication/appeal.md) is drafted with evidence and filed ([Claim Denial.appeal](../claim-adjudication/claim-denial.md#operations); [Appeal.draft](../claim-adjudication/appeal.md#operations); [Appeal.file](../claim-adjudication/appeal.md#operations)). *Rules:* [Appeal](../claim-adjudication/appeal.md#integrity-rules) rules 1, 3 and 4.
   - another party is responsible: the claim is billed to the right coverage (for example coordination-of-benefits denial, injury coverage) through [Submit Claim](submit-claim.md).
4. When the corrected claim's adjudication or the appeal decision is posted, the denial is resolved ([Appeal.record-decision](../claim-adjudication/appeal.md#operations); [Claim Denial.resolve](../claim-adjudication/claim-denial.md#operations)). *Rules:* [Appeal](../claim-adjudication/appeal.md#integrity-rules) rule 5.
5. The owner records root cause and preventable indicator and closes the denial ([Claim Denial.close](../claim-adjudication/claim-denial.md#operations)). *Rules:* [Claim Denial](../claim-adjudication/claim-denial.md#integrity-rules) rule 5.

## Alternatives / Conditions

- 3a. The denial is a patient-responsibility denial (for example a non-covered service with a valid waiver, or a Medicare medical-necessity denial with a signed ABN and GA modifier): the amount is transferred to patient responsibility ([Claim Denial.transfer-to-patient](../claim-adjudication/claim-denial.md#operations)). *Rules:* [Claim Denial](../claim-adjudication/claim-denial.md#integrity-rules) rule 4; [Claim Adjustment](../claim-adjudication/claim-adjustment.md#integrity-rules) rule 2.
- 3b. Not recoverable (timely filing expired without proof, no authorization and no retroactive option, small balance below the threshold): written off with a reason and, above the amount the business sets, approval ([Claim Denial.write-off](../claim-adjudication/claim-denial.md#operations)). *Rules:* [Claim Denial](../claim-adjudication/claim-denial.md#integrity-rules) rules 3 and 4.
- 3c. A prior-authorization denial: the treating Provider first requests a peer-to-peer review ([Prior Authorization.record-peer-to-peer](../../case/decision/prior-authorization.md#operations)); if the denial stands, an Appeal contesting the authorization is filed.
- 4a. The appeal is upheld: the owner decides whether to escalate to the next level ([Appeal.escalate](../claim-adjudication/appeal.md#operations)) by the amount at stake and the evidence, or to write off.
- 4b. The Payer reprocesses the claim on its own before the appeal is decided: the appeal is withdrawn ([Appeal.withdraw](../claim-adjudication/appeal.md#operations)) and the new adjudication is posted.
- 1a. The deadline will pass before the work can be done: the owner files a timely appeal with the evidence available and supplements it, rather than missing the deadline.

## Outcome

The denied amount is paid, billed to the right party, or written off with approval, and the cause is recorded.

## Output

Corrected claim or appeal with decision; resolution and amounts recovered or written off; root cause and preventable indicator.

## Postconditions

The claim's balance is reconciled; denial statistics by category and preventable share are current.

## Related Use Cases

[Post Remittance](post-remittance.md) opens denials and posts the results; [Submit Claim](submit-claim.md) submits corrected and other-payer claims; [Request Prior Authorization](request-prior-authorization.md) handles authorization extensions after a denial.

## Invoked Entity Operations

[Claim Denial.assign](../claim-adjudication/claim-denial.md#operations); [Claim Denial.resubmit-corrected-claim](../claim-adjudication/claim-denial.md#operations); [Claim Denial.appeal](../claim-adjudication/claim-denial.md#operations); [Claim Denial.transfer-to-patient](../claim-adjudication/claim-denial.md#operations); [Claim Denial.write-off](../claim-adjudication/claim-denial.md#operations); [Claim Denial.resolve](../claim-adjudication/claim-denial.md#operations); [Claim Denial.close](../claim-adjudication/claim-denial.md#operations); [Appeal.draft](../claim-adjudication/appeal.md#operations); [Appeal.file](../claim-adjudication/appeal.md#operations); [Appeal.record-decision](../claim-adjudication/appeal.md#operations); [Appeal.escalate](../claim-adjudication/appeal.md#operations); [Appeal.withdraw](../claim-adjudication/appeal.md#operations); [Health Care Claim.replace](../../coverage/coverage/health-care-claim.md#operations); [Prior Authorization.record-peer-to-peer](../../case/decision/prior-authorization.md#operations)

## Role definitions

- [Billing Specialist](../roles/billing-specialist.md)
- [Provider](../roles/provider.md)
- [Payer Reviewer](../roles/payer-reviewer.md)
