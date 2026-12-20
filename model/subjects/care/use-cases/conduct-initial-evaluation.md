---
type: use-case
title: "Conduct Initial Evaluation"
description: "Open a therapy episode with the physical therapist's evaluation: history, examination, outcome-measure baselines, treatment diagnosis, evaluation complexity, and the proposed plan of care."
tags: [health-care, physical-therapy, canonical-model, use-case]
---

# Conduct Initial Evaluation

## Goal

The physical therapist establishes what is wrong, how it limits the Patient's function, whether therapy can help, and what the plan is, with baselines that later progress will be measured against and documentation that supports the evaluation charge.

## Actors

Physical therapist (primary; [Provider](../roles/provider.md)); Patient; referring Provider (receives the plan); front desk ([Scheduler](../roles/scheduler.md)) (books the plan's visits).

## Trigger

The Patient checks in for the first visit of a new episode, from a referral or by direct access.

## Preconditions

The Patient is checked in ([Check In Patient](check-in-patient.md)); coverage is verified; any authorization or referral the Payer requires for the evaluation is on record.

## Input

Referral and diagnosis from the referring Provider (if any); Patient intake questionnaire; outcome-measure questionnaires; examination findings.

## Context

The initial evaluation is billed as one untimed code whose level (low, moderate or high complexity) depends on the history, the body systems examined, the presentation and the decision-making documented. In all US states a Patient may see a physical therapist without a referral, but many states limit the treatment days or period before a physician must be involved, and Medicare and many plans still require a physician or non-physician practitioner to certify the plan. The baseline outcome-measure scores taken here are what progress reports and discharge are judged against.

## Flow

1. The therapist opens the [Therapy Episode](../encounter/episode-of-care.md) for the condition and discipline, linked to the referral if there is one ([Episode of Care.open](../encounter/episode-of-care.md#operations); [Referral.accept](../care-plan/referral.md#operations)). *Rules:* [Episode of Care](../encounter/episode-of-care.md#integrity-rules) rule 1; [Referral](../care-plan/referral.md#integrity-rules) rule 1.
2. The evaluation visit starts ([Therapy Visit.start](../encounter/therapy-visit.md#operations)).
3. The therapist records the subjective history, the presenting concern and its onset, prior level of function, personal factors and comorbidities, and red-flag screening ([Observation.record](../observation/observation.md#operations); [Condition.record](../observation/condition.md#operations)).
4. The therapist examines the body systems involved and records findings (range of motion, strength, special tests, gait, balance) and functional limitations ([Observation.record](../observation/observation.md#operations)). *Rules:* [observation-requires-subject-time-source](../rules/observation-requires-subject-time-source.md).
5. The Patient completes standardized outcome measures for the body region (for example a lower-extremity functional scale, a neck or back disability index); the scores are recorded as baselines with the instrument and version ([Observation.finalize](../observation/observation.md#operations)). *Rules:* [Observation](../observation/observation.md#integrity-rules) rules 3 and 4.
6. The therapist records the treatment diagnoses (and the referring medical diagnosis) and the assessment: prognosis, whether skilled therapy is needed, and the evaluation complexity ([Therapy Visit.record-intervention](../encounter/therapy-visit.md#operations)). *Rules:* [Therapy Visit](../encounter/therapy-visit.md#integrity-rules) rules 3 and 4.
7. The therapist proposes measurable short- and long-term goals and the plan: interventions, frequency, duration and certification period ([Care Goal.propose](../care-plan/care-goal.md#operations); [Therapy Plan of Care.establish](../care-plan/therapy-plan-of-care.md#operations)). *Rules:* [Therapy Plan of Care](../care-plan/therapy-plan-of-care.md#integrity-rules) rules 1 and 6; [Care Goal](../care-plan/care-goal.md#integrity-rules) rule 1.
8. Any treatment given at the same visit is recorded with its minutes; units are derived and the visit is signed ([Therapy Visit.derive-units](../encounter/therapy-visit.md#operations); [Therapy Visit.sign](../encounter/therapy-visit.md#operations)). *Rules:* [Therapy Visit](../encounter/therapy-visit.md#integrity-rules) rules 1 and 2.
9. The plan is sent for certification when the Payer requires it ([Certify Plan of Care](certify-plan-of-care.md)), and visits are booked to its frequency ([Schedule Appointment](schedule-appointment.md)).

## Alternatives / Conditions

- 1a. Direct access with no referral: the state's direct-access limit (days or visits before physician involvement) is recorded on the episode and tracked; when the plan needs certification, the therapist sends it to the Patient's physician.
- 3a. A red flag (for example signs of fracture, cauda equina, infection or a non-musculoskeletal cause) is found: the therapist refers the Patient to a physician, records the referral, and either does not start treatment or limits it to what is safe; the episode may be cancelled ([Episode of Care.cancel](../encounter/episode-of-care.md#operations)).
- 6a. Skilled therapy is not indicated: the evaluation is billed alone, the Patient is given advice or a home program, and the episode is finished ([Discharge Therapy Episode](discharge-therapy-episode.md)).
- 7a. The Payer requires prior authorization for treatment visits: the request is submitted with the evaluation and plan ([Request Prior Authorization](request-prior-authorization.md)); treatment visits wait for approval unless the business's at-risk policy applies.
- 8a. An assistant will furnish part of the treatment: the plan names it, and the supervision required by the Payer and the state is recorded. *Rules:* [Therapy Visit](../encounter/therapy-visit.md#integrity-rules) rule 5.

## Outcome

A Therapy Episode with an evaluation, baselines, treatment diagnoses, goals and a proposed plan of care; the evaluation charge at the documented complexity.

## Output

Signed evaluation; baseline outcome scores; Therapy Plan of Care awaiting certification; charges; booked visits.

## Postconditions

Goals have baselines; the plan's certification period and progress-report counter start; authorization and referral visits begin to be consumed.

## Related Use Cases

[Check In Patient](check-in-patient.md) precedes it; [Certify Plan of Care](certify-plan-of-care.md), [Request Prior Authorization](request-prior-authorization.md) and [Record Therapy Visit and Derive Billable Units](record-therapy-visit.md) follow.

## Invoked Entity Operations

[Episode of Care.open](../encounter/episode-of-care.md#operations); [Referral.accept](../care-plan/referral.md#operations); [Therapy Visit.start](../encounter/therapy-visit.md#operations); [Observation.record](../observation/observation.md#operations); [Condition.record](../observation/condition.md#operations); [Observation.finalize](../observation/observation.md#operations); [Therapy Visit.record-intervention](../encounter/therapy-visit.md#operations); [Care Goal.propose](../care-plan/care-goal.md#operations); [Therapy Plan of Care.establish](../care-plan/therapy-plan-of-care.md#operations); [Therapy Visit.derive-units](../encounter/therapy-visit.md#operations); [Therapy Visit.sign](../encounter/therapy-visit.md#operations); [Episode of Care.cancel](../encounter/episode-of-care.md#operations)

## Role definitions

- [Provider](../roles/provider.md)
- [Patient](../roles/patient.md)
- [Scheduler](../roles/scheduler.md)
