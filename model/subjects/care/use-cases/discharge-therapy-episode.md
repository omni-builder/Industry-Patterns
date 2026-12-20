---
type: use-case
title: "Discharge Therapy Episode"
description: "End a therapy episode with final outcome measures, goal status, a discharge summary and a home program, whether goals were met or the Patient stopped coming."
tags: [health-care, physical-therapy, canonical-model, use-case]
---

# Discharge Therapy Episode

## Goal

Every episode ends with a recorded reason, final outcomes compared with baseline, and a summary for the Patient and the referring practitioner, so outcomes can be reported and open authorizations, appointments and plans are closed.

## Actors

Physical therapist (primary; [Provider](../roles/provider.md)); Patient; front desk ([Scheduler](../roles/scheduler.md)) (cancels future appointments); referring practitioner (receives the summary).

## Trigger

Goals are met; the Patient has reached a plateau; the Patient asks to stop; the Payer's benefit is exhausted and the Patient declines self-pay; or the Patient has not returned for the period the clinic sets (commonly 30 days) without a scheduled visit.

## Preconditions

An open Therapy Episode.

## Input

Final outcome measures and impairment measures (when the Patient attends a last visit); goal status; home program.

## Context

A discharge summary is required for the episode record. When the Patient attends a final visit the physical therapist re-measures and the visit is a treatment visit (the summary itself is not billed separately). When the Patient simply stops attending, the therapist writes the summary from the last visit's data. Clinics report outcomes by episode (change from baseline, visits per episode, percentage reaching the minimal clinically important difference) to payers and registries, which needs a clean end date and reason.

## Flow

1. The therapist confirms the discharge reason and, at a last visit, re-administers the outcome measures ([Observation.record](../observation/observation.md#operations)). *Rules:* [Observation](../observation/observation.md#integrity-rules) rule 4.
2. The therapist records the final status of each goal ([Care Goal.complete](../care-plan/care-goal.md#operations) or [Care Goal.cancel](../care-plan/care-goal.md#operations)). *Rules:* [Care Goal](../care-plan/care-goal.md#integrity-rules) rule 2.
3. The therapist gives the Patient the home program and the discharge instructions, and writes the discharge summary (outcomes against baseline, goals, reason, recommendations).
4. Future appointments are cancelled ([Appointment.cancel](../../scheduling/appointment/appointment.md#operations)) and the plan is discontinued ([Therapy Plan of Care.discontinue](../care-plan/therapy-plan-of-care.md#operations)).
5. The episode is finished with the end date and reason ([Episode of Care.finish](../encounter/episode-of-care.md#operations)). *Rules:* [Episode of Care](../encounter/episode-of-care.md#integrity-rules) rule 3.
6. Any authorization not used is released ([Prior Authorization.release](../../case/decision/prior-authorization.md#operations)), the referral is fulfilled ([Referral.fulfill](../care-plan/referral.md#operations)), and the summary is sent to the referring practitioner.

## Alternatives / Conditions

- 1a. The Patient stopped attending: the therapist discharges from the last visit's data, records "did not return" and the last attended date; the final outcome is reported as missing, not copied from earlier.
- 1b. Discharge because the benefit is exhausted while skilled need remains: the reason is recorded; the Patient is offered self-pay or a home program, and the episode may later be reopened under a new benefit year or coverage.
- 5a. An unsigned note or a scheduled appointment remains: the episode cannot be finished until each is signed or cancelled. *Rules:* [Episode of Care](../encounter/episode-of-care.md#integrity-rules) rule 3.
- 5b. The Patient returns for the same condition within the period the clinic sets: the episode is reopened ([Episode of Care.reopen](../encounter/episode-of-care.md#operations)) and a re-evaluation is done; after that period a new episode starts with a new evaluation.

## Outcome

The episode is finished with reason, end date and final outcomes; nothing remains scheduled or open.

## Output

Discharge summary; final outcome scores and change from baseline; home program; closed plan, authorization and referral.

## Postconditions

Episode outcome data is complete for reporting; the Patient's chart shows the episode as finished.

## Related Use Cases

[Report Therapy Progress](report-therapy-progress.md) often leads to it; [Conduct Initial Evaluation](conduct-initial-evaluation.md) starts a later episode.

## Invoked Entity Operations

[Observation.record](../observation/observation.md#operations); [Care Goal.complete](../care-plan/care-goal.md#operations); [Care Goal.cancel](../care-plan/care-goal.md#operations); [Appointment.cancel](../../scheduling/appointment/appointment.md#operations); [Therapy Plan of Care.discontinue](../care-plan/therapy-plan-of-care.md#operations); [Episode of Care.finish](../encounter/episode-of-care.md#operations); [Episode of Care.reopen](../encounter/episode-of-care.md#operations); [Prior Authorization.release](../../case/decision/prior-authorization.md#operations); [Referral.fulfill](../care-plan/referral.md#operations)

## Role definitions

- [Provider](../roles/provider.md)
- [Patient](../roles/patient.md)
- [Scheduler](../roles/scheduler.md)
