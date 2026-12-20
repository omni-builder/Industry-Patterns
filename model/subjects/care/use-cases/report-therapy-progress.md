---
type: use-case
title: "Report Therapy Progress"
description: "Measure progress against the baselines and goals at the required interval, justify continued skilled therapy, and revise the plan or move toward discharge."
tags: [health-care, physical-therapy, canonical-model, use-case]
---

# Report Therapy Progress

## Goal

At least once every progress reporting period the physical therapist shows, with the same measures used at evaluation, whether the Patient is improving and why skilled therapy is still needed, so continued visits are justified to the Payer and the plan stays current.

## Actors

Physical therapist (primary; [Provider](../roles/provider.md)); Patient; referring or certifying practitioner (receives the report); Payer reviewer (may ask for it with an authorization extension).

## Trigger

The visit counter reaches the 10th treatment day since the last report (Medicare), the Payer's or authorization's reporting interval arrives, or the therapist judges a significant change.

## Preconditions

A Therapy Episode with baselines and goals and a plan of care in force.

## Input

Re-administered outcome measures; re-measured impairments; goal status; attendance and home-program adherence.

## Context

Medicare requires a progress report by the physical therapist at least once every 10 treatment days; it is not a separately billable service (a re-evaluation is billable only when new findings or a significant change justify it). Commercial payers and utilization-management companies often ask for progress with each authorization extension, measured with the same instruments. A change from baseline is meaningful only when it exceeds the instrument's minimal clinically important difference.

## Flow

1. The system flags that a progress report is due at the next visit. *Rules:* [Therapy Plan of Care](../care-plan/therapy-plan-of-care.md#integrity-rules) rule 5.
2. The physical therapist re-administers the same outcome measures and re-measures key impairments ([Observation.record](../observation/observation.md#operations)). *Rules:* [Observation](../observation/observation.md#integrity-rules) rules 3 and 4.
3. The therapist records each goal's status against its baseline and target ([Care Goal.record-progress](../care-plan/care-goal.md#operations)). *Rules:* [Care Goal](../care-plan/care-goal.md#integrity-rules) rule 2; [Therapy Plan of Care](../care-plan/therapy-plan-of-care.md#integrity-rules) rule 6.
4. The therapist writes the assessment: progress, barriers, why skilled therapy is still needed, and the plan for the next period; the report is recorded on the plan and resets the counter ([Therapy Plan of Care.record-progress-report](../care-plan/therapy-plan-of-care.md#operations)). *Rules:* [Therapy Plan of Care](../care-plan/therapy-plan-of-care.md#integrity-rules) rule 5.
5. The report is sent to the referring or certifying practitioner and, when an extension is needed, to the Payer with the extension request ([Prior Authorization.extend](../../case/decision/prior-authorization.md#operations)).

## Alternatives / Conditions

- 3a. A goal is met: it is completed ([Care Goal.complete](../care-plan/care-goal.md#operations)) and a new goal may be proposed; when all long-term goals are met the therapist plans discharge ([Discharge Therapy Episode](discharge-therapy-episode.md)).
- 3b. No meaningful progress over two periods: the therapist changes the approach, refers the Patient back to the physician, or plans discharge; continued visits without a reason are not supported.
- 4a. A significant change (new injury, surgery, new diagnosis): a billable re-evaluation is done instead, and the plan is revised and recertified ([Therapy Plan of Care.revise](../care-plan/therapy-plan-of-care.md#operations); [Certify Plan of Care](certify-plan-of-care.md)). *Rules:* [Therapy Visit](../encounter/therapy-visit.md#integrity-rules) rule 3.
- 4b. The plan's frequency or duration changes: the plan is revised; a change needing recertification goes to [Certify Plan of Care](certify-plan-of-care.md).
- 1a. The 11th treatment day arrives without a report: the visit is flagged and the report is completed at or before it; visits past it are at risk on review.
- 5a. The Payer denies the extension: see [Request Prior Authorization](request-prior-authorization.md) alternatives and [Work Claim Denial](work-claim-denial.md) 3c.

## Outcome

Progress is measured and documented; the plan continues, changes, or moves to discharge.

## Output

Progress report with outcome scores, change from baseline, goal status and plan; extension request when needed.

## Postconditions

A new progress reporting period starts; goal statuses are current.

## Related Use Cases

[Record Therapy Visit and Derive Billable Units](record-therapy-visit.md) counts the treatment days; [Certify Plan of Care](certify-plan-of-care.md) recertifies changed plans; [Discharge Therapy Episode](discharge-therapy-episode.md) follows when goals are met.

## Invoked Entity Operations

[Observation.record](../observation/observation.md#operations); [Care Goal.record-progress](../care-plan/care-goal.md#operations); [Care Goal.complete](../care-plan/care-goal.md#operations); [Therapy Plan of Care.record-progress-report](../care-plan/therapy-plan-of-care.md#operations); [Therapy Plan of Care.revise](../care-plan/therapy-plan-of-care.md#operations); [Prior Authorization.extend](../../case/decision/prior-authorization.md#operations)

## Role definitions

- [Provider](../roles/provider.md)
- [Patient](../roles/patient.md)
- [Payer Reviewer](../roles/payer-reviewer.md)
