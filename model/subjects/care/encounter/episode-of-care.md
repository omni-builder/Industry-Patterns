---
type: entity
title: "Episode of Care"
---

# Episode of Care

Subject: [Health Care](../README.md). ABE: [Encounter](README.md).

Also known as: Therapy Episode (Physical Therapy).

## Definition and detail

A period during which an organization takes responsibility for a Patient's care toward one health concern or objective, grouping the encounters, plans, requests and outcomes of that care.

Logical attributes: Episode Identifier; Episode Type; Episode Status; Patient; Conditions addressed; Managing Organization; Care Manager or Primary Provider; Referral reference; Start Date; End Date; Status History.

### In industries

- **Therapy Episode** (Physical Therapy): One course of therapy for one concern (for example a post-operative knee), from the initial evaluation to discharge. It records the access basis: a Referral, or direct access where the state allows treatment without one (some states limit direct access to a number of days or visits, after which a referral or physician involvement is required). Rule: an episode started under direct access cannot continue past the state's direct-access limit unless a referral or the required physician involvement is recorded; the visit that would exceed it is refused. Attributes: Episode Identifier; Episode Status; Patient; Presenting Concern; Onset or Surgery Date; Access Basis (referral or direct access); Direct Access Limit (days or visits) and Remaining; Managing Therapist; Referring Provider; Discharge Reason; Discharge Date.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#episode-of-care) | Episode of Care |
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#therapy-episode) | Therapy Episode |
| HL7 FHIR (standard) | EpisodeOfCare |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Episode of Care | groups | [Encounter](encounter.md) | M:M | [health-care](../../../../industry-patterns/health-care.md) |
| Episode of Care | concerns | [Patient](../patient/patient.md) | M:1 | [health-care](../../../../industry-patterns/health-care.md) |
| Episode of Care | addresses | [Condition](../observation/condition.md) | M:M | [health-care](../../../../industry-patterns/health-care.md) |
| [Referral](../care-plan/referral.md) | results in | Episode of Care | 1:0..M | [health-care](../../../../industry-patterns/health-care.md) |
| [Care Plan](../care-plan/care-plan.md) | belongs to | Episode of Care | M:0..1 | [health-care](../../../../industry-patterns/health-care.md) |
| [Care Team](care-team.md) | supports | Episode of Care | M:M | [health-care](../../../../industry-patterns/health-care.md) |
| [Patient](../patient/patient.md) | has | Therapy Episode | 1:0..M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| [Referral](../care-plan/referral.md) | may initiate | Therapy Episode | 1:0..M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| Therapy Episode | concerns | [Presenting Concern](../observation/condition.md) | 1:1..M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| Therapy Episode | has | [Precaution or Contraindication](../../../../industry-patterns/physical-therapy-clinic.md#concepts-applications-typically-add) | 1:0..M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| Therapy Episode | has | [Functional Limitation](../observation/observation.md) | 1:0..M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| Therapy Episode | begins with | [Therapy Evaluation](therapy-visit.md) | 1:1..M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| Therapy Episode | has | [Outcome Measure Result](../observation/observation.md) | 1:0..M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| Therapy Episode | governed by | [Plan of Care](../care-plan/therapy-plan-of-care.md) | 1:0..M versions | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| Therapy Episode | contains | [Therapy Visit](therapy-visit.md) | 1:1..M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| Therapy Episode | has | [Home Exercise Program](../../../../industry-patterns/physical-therapy-clinic.md#concepts-applications-typically-add) | 1:0..M versions | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| Therapy Episode | concludes with | [Discharge Summary](../../document/evidence/note.md) | 1:0..1 | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |

## Lifecycle

- **Planned → Active**: the first Encounter of the episode takes place (in therapy, the initial evaluation).
- **Active → On Hold** and back: care pauses for a reason the business tracks (surgery, illness, travel, authorization pending); the pause and its reason are kept in the status history.
- **Active or On Hold → Finished**: the responsible Provider closes the episode with a reason (goals met, plateau, Patient choice, referred elsewhere, non-attendance) and, in therapy, a discharge summary; terminal unless reopened.
- **Finished → Active** (reopened): the same concern recurs within the period the business sets (commonly 30 to 60 days in therapy); a later recurrence opens a new episode with a new evaluation.
- **Planned → Cancelled**: care never started; terminal. **Any → Entered in Error**; terminal.

## Operations

- open
- add-encounter
- place-on-hold
- resume
- finish
- reopen
- cancel

## Integrity rules

1. An Episode of Care concerns exactly one Patient ([episode-must-concern-one-patient](../rules/episode-must-concern-one-patient.md)).
2. An Encounter can be grouped into an episode only if it concerns the same Patient and falls between the episode's start date and end date (or the episode is still open).
3. An episode cannot be finished while it has a scheduled future Appointment or an unsigned visit note; finishing records the reason and the end date.
