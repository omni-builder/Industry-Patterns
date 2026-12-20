---
type: use-case
title: "Certify Plan Of Care"
description: "Obtain the physician's or non-physician practitioner's signature on a therapy plan of care, track the certification period, and recertify when it ends or the plan changes significantly."
tags: [health-care, physical-therapy, canonical-model, use-case]
---

# Certify Plan Of Care

## Goal

Every therapy visit billed to a Payer that requires certification falls inside a certified plan, so claims are not denied for a missing or expired certification.

## Actors

Clinic staff who track certifications (primary; [Care Coordinator](../roles/care-coordinator.md)); physical therapist ([Provider](../roles/provider.md)); certifying physician or non-physician practitioner (external Provider).

## Trigger

A plan of care is established at the initial evaluation; the certification period is about to end; or the plan changes significantly (new diagnosis, a large change in frequency or duration, a new body region).

## Preconditions

A [Therapy Plan of Care](../care-plan/therapy-plan-of-care.md) exists for the episode with its proposed period.

## Input

The plan (diagnoses, goals, interventions, frequency, duration); the certifying practitioner; for recertification, the progress made and the revised plan.

## Context

For Medicare outpatient therapy, the physician or non-physician practitioner must sign the initial plan (certification), and the plan covers up to 90 calendar days. CMS expects the signature within 30 days of the evaluation; a later signature is accepted with the reason for the delay. Since 2025, Medicare accepts a written order or referral on file in place of the signature on the initial plan, when the therapist documents that the plan was sent to the referring practitioner within 30 days of the evaluation; many clinics still collect signatures, and a signature is still needed when the practitioner changes the plan and for recertification. Commercial plans vary: many use authorization instead of certification.

## Flow

1. The plan is sent to the certifying practitioner with the evaluation; the send date is recorded.
2. Staff track unsigned plans daily and follow up by the clinic's schedule (for example at 7, 14 and 21 days). *Rules:* [Therapy Plan of Care](../care-plan/therapy-plan-of-care.md#integrity-rules) rule 2.
3. The signed plan is received and recorded with the signature date and the certified period ([Therapy Plan of Care.certify](../care-plan/therapy-plan-of-care.md#operations)). *Rules:* [Therapy Plan of Care](../care-plan/therapy-plan-of-care.md#integrity-rules) rule 4.
4. Claims held for the missing certification are released to [Submit Claim](submit-claim.md). *Rules:* [Therapy Plan of Care](../care-plan/therapy-plan-of-care.md#integrity-rules) rule 2.
5. Before the period ends, or when the plan changes significantly, the therapist revises the plan with progress and new goals and it is sent for recertification ([Therapy Plan of Care.revise](../care-plan/therapy-plan-of-care.md#operations); [Therapy Plan of Care.recertify](../care-plan/therapy-plan-of-care.md#operations)). *Rules:* [Therapy Plan of Care](../care-plan/therapy-plan-of-care.md#integrity-rules) rule 3.

## Alternatives / Conditions

- 2a. The signature arrives more than 30 days after the evaluation: it is recorded as a delayed certification with the reason (for example the practitioner was unavailable, the plan was sent and lost) ([Therapy Plan of Care.record-delayed-certification](../care-plan/therapy-plan-of-care.md#operations)).
- 2b. The order-on-file alternative applies: the plan is treated as certified from the send date when the Payer accepts it, the referral is on file, and the plan was sent within the required time; if the practitioner later changes the plan, the change is signed.
- 3a. The practitioner changes the plan (fewer visits, different interventions): the therapist accepts the change as a new plan version, or discusses it and resends.
- 3b. The practitioner refuses to sign: the therapist contacts the practitioner; the Patient may find another certifying practitioner; visits continue only as self-pay or under another Payer, with the Patient told in advance.
- 5a. The period ends with no recertification: visits after the end date are flagged as not billable to the Payer. *Rules:* [Therapy Plan of Care](../care-plan/therapy-plan-of-care.md#integrity-rules) rule 3.
- 5b. The plan is no longer needed (goals met or Patient stops): it is discontinued at discharge ([Therapy Plan of Care.discontinue](../care-plan/therapy-plan-of-care.md#operations)).

## Outcome

A certified plan covers the visits billed; gaps are visible before they cause denials.

## Output

Certification or recertification with signature date and period; delayed-certification reason when one applies; released claims.

## Postconditions

Each visit refers to the plan version in force on its date.

## Related Use Cases

[Conduct Initial Evaluation](conduct-initial-evaluation.md) and [Report Therapy Progress](report-therapy-progress.md) produce the plans certified here; [Submit Claim](submit-claim.md) and [Work Claim Denial](work-claim-denial.md) handle the billing that depends on it.

## Invoked Entity Operations

[Therapy Plan of Care.certify](../care-plan/therapy-plan-of-care.md#operations); [Therapy Plan of Care.record-delayed-certification](../care-plan/therapy-plan-of-care.md#operations); [Therapy Plan of Care.revise](../care-plan/therapy-plan-of-care.md#operations); [Therapy Plan of Care.recertify](../care-plan/therapy-plan-of-care.md#operations); [Therapy Plan of Care.discontinue](../care-plan/therapy-plan-of-care.md#operations)

## Role definitions

- [Care Coordinator](../roles/care-coordinator.md)
- [Provider](../roles/provider.md)
