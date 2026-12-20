---
type: use-case
title: "Record Therapy Visit And Derive Billable Units"
description: "Document a treatment visit's interventions and minutes, derive billable units under the Payer's unit rule, apply assistant and authorization rules, and produce the visit's charges."
tags: [health-care, physical-therapy, canonical-model, use-case]
---

# Record Therapy Visit And Derive Billable Units

## Goal

The visit's documentation supports exactly the units billed: minutes are recorded per intervention, units come from one rule applied to the whole visit, and charges carry the right codes and modifiers for the Payer.

## Actors

Physical therapist or physical therapist assistant (primary; [Provider](../roles/provider.md)); supervising physical therapist (co-signs where required); [Billing Specialist](../roles/billing-specialist.md) (reviews charges held by edits).

## Trigger

A checked-in Patient begins a treatment visit under an active plan of care.

## Preconditions

A [Therapy Plan of Care](../care-plan/therapy-plan-of-care.md) is in force for the date; the Patient is checked in.

## Input

Interventions performed with start and stop times or minutes; who furnished each; the Patient's response; any observations or outcome scores taken.

## Context

Most physical-therapy treatment codes are timed, in 15-minute units. Medicare and payers that follow it count the total timed minutes of the visit and convert them to units once (the "8-minute rule"); some commercial payers apply the rule to each code separately, which gives fewer units for the same minutes. Getting units wrong is the most common reason for therapy audit recoveries. Medicare pays services furnished in part by an assistant at 85 %, and the National Correct Coding Initiative (NCCI) bundles some code pairs unless a modifier shows they were separate.

## Flow

1. The visit starts against the appointment and the plan version in force ([Therapy Visit.start](../encounter/therapy-visit.md#operations)). *Rules:* [Therapy Visit](../encounter/therapy-visit.md#integrity-rules) rule 7; [Therapy Plan of Care](../care-plan/therapy-plan-of-care.md#integrity-rules) rule 4.
2. The system shows what gates billing today: certification status, authorization visits or units remaining, progress report due. *Rules:* [Therapy Visit](../encounter/therapy-visit.md#integrity-rules) rule 6; [Therapy Plan of Care](../care-plan/therapy-plan-of-care.md#integrity-rules) rule 5; [Prior Authorization](../../case/decision/prior-authorization.md#integrity-rules) rule 4.
3. Each intervention is recorded with its code, minutes, who furnished it and the Patient's response ([Therapy Visit.record-intervention](../encounter/therapy-visit.md#operations); [Procedure](../observation/procedure.md) as Intervention Delivery). *Rules:* [Therapy Visit](../encounter/therapy-visit.md#integrity-rules) rules 2 and 5.
4. The system derives units under the unit rule of the Payer billed and shows the result and the minutes it came from ([Therapy Visit.derive-units](../encounter/therapy-visit.md#operations)). *Rules:* [Therapy Visit](../encounter/therapy-visit.md#integrity-rules) rule 1.
5. The system applies the modifiers: GP on every therapy line; CQ where an assistant furnished more than 10 % of a service's minutes for a Medicare claim; KX once the Patient's therapy charges for the year pass the threshold and the record supports medical necessity; 59 or X modifiers for NCCI pairs that were separate. *Rules:* [Therapy Visit](../encounter/therapy-visit.md#integrity-rules) rule 4; [Health Coverage](../../coverage/coverage/health-coverage.md#integrity-rules).
6. The clinician writes the daily note (assessment of the response, plan for next visit) and signs the visit; an assistant's visit is co-signed where the Payer or state requires ([Therapy Visit.sign](../encounter/therapy-visit.md#operations); [Therapy Visit.co-sign](../encounter/therapy-visit.md#operations)). *Rules:* [Therapy Visit](../encounter/therapy-visit.md#integrity-rules) rule 5.
7. Signing produces the visit's Charges and consumes one visit (or the units) from the authorization ([Prior Authorization.consume](../../case/decision/prior-authorization.md#operations)). *Rules:* [claim-line-must-trace-to-delivered-service](../rules/claim-line-must-trace-to-delivered-service.md); [Prior Authorization](../../case/decision/prior-authorization.md#integrity-rules) rule 2.

## Alternatives / Conditions

- 2a. Certification expired or authorization exhausted: the clinician is warned before treating; the visit proceeds only with an ABN, a self-pay agreement, or another payer, or is rescheduled. *Rules:* [Therapy Visit](../encounter/therapy-visit.md#integrity-rules) rule 6.
- 2b. A progress report is due: the physical therapist writes it at this visit ([Report Therapy Progress](report-therapy-progress.md)); an assistant cannot.
- 3a. Fewer than 8 total timed minutes: no timed unit is billed; untimed services are still billed once.
- 4a. A per-code Payer: units are derived per code; minutes are not moved between codes to reach 8.
- 4b. Two clinicians treat at the same time (for example a co-treatment with occupational therapy): each discipline counts only its own minutes and the same minutes are not billed twice.
- 6a. Supervision required for the assistant's visit was not met: the visit cannot be signed for billing to that Payer; it is recorded and billed only where allowed.
- 6b. A correction after signing (wrong minutes, wrong code): the visit is amended with a reason; if a claim was submitted, a replacement claim follows ([Therapy Visit.amend](../encounter/therapy-visit.md#operations)). *Rules:* [Therapy Visit](../encounter/therapy-visit.md#integrity-rules) rule 8.
- 1a. The Patient leaves before treatment or the visit is abandoned: the visit is cancelled and no authorization is consumed ([Therapy Visit.cancel](../encounter/therapy-visit.md#operations); [Prior Authorization.release](../../case/decision/prior-authorization.md#operations)).

## Outcome

A signed visit with minutes, units and charges that agree with each other and with the Payer's rules.

## Output

Daily note; per-intervention minutes; derived units with the rule and its version; charges with modifiers; authorization consumption.

## Postconditions

The progress-report counter, the yearly therapy total for the KX threshold, and the authorization remaining are updated.

## Related Use Cases

[Check In Patient](check-in-patient.md) precedes it; [Submit Claim](submit-claim.md) bills the charges; [Report Therapy Progress](report-therapy-progress.md) is triggered by the counter.

## Invoked Entity Operations

[Therapy Visit.start](../encounter/therapy-visit.md#operations); [Therapy Visit.record-intervention](../encounter/therapy-visit.md#operations); [Therapy Visit.derive-units](../encounter/therapy-visit.md#operations); [Therapy Visit.sign](../encounter/therapy-visit.md#operations); [Therapy Visit.co-sign](../encounter/therapy-visit.md#operations); [Therapy Visit.amend](../encounter/therapy-visit.md#operations); [Therapy Visit.cancel](../encounter/therapy-visit.md#operations); [Prior Authorization.consume](../../case/decision/prior-authorization.md#operations); [Prior Authorization.release](../../case/decision/prior-authorization.md#operations)

## Role definitions

- [Provider](../roles/provider.md)
- [Billing Specialist](../roles/billing-specialist.md)
- [Patient](../roles/patient.md)
