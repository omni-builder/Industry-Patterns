---
type: entity
title: "Observation"
---

# Observation

Subject: [Health Care](../README.md).

Specializes: [Measurement](../../measurement/measure/measurement.md). Inherit its meaning; apply the refinements below in this context.

Also known as: Clinical Finding (Physical Therapy); Functional Limitation (Physical Therapy); Subjective History (Physical Therapy); Outcome Measure Result (Physical Therapy); Goal Progress (Physical Therapy).

## Definition and detail

A measured, asserted, or observed fact about a Patient or specimen.

Logical attributes: Observation Identifier; Observation Code; Category (vital sign, laboratory, functional status, survey or questionnaire score, social history, exam finding); Observation Status; Patient; Encounter; Observed Date/Time; Value; Unit; Interpretation; Method; Body Site and Laterality; Reference Range; Performer or Respondent; Instrument and version (for scored questionnaires); Source.

### In industries

- **Clinical Finding** (Physical Therapy): A test or measure from the evaluation or a visit: range of motion, strength grade, special test result, girth, gait observation. Attributes: Finding Identifier; Test or Measure; Body Site and Laterality; Value; Unit; Method; Performed By; Date.
- **Functional Limitation** and **Subjective History** (Physical Therapy): The Patient's reported pain, function, prior level of function and goals, recorded as observations with the Patient as respondent.
- **Outcome Measure Result** (Physical Therapy): The score of a standardized instrument such as the Lower Extremity Functional Scale, Oswestry Disability Index, Neck Disability Index, Patient-Specific Functional Scale or DASH, taken at evaluation as the baseline, at each progress report, and at discharge. The instrument's definition, scoring and minimal clinically important difference are a [Measure](../../measurement/measure/measure.md) (*Outcome Measure Definition*). Attributes: Result Identifier; Instrument and version; Administered Date; Respondent; Raw Score; Scaled Score; Change from Baseline; MCID Met Indicator; Administered By.
- **Goal Progress** (Physical Therapy): The measurement a goal's achievement status is judged on.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#encounters-and-clinical-documentation) | Observation |
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#evaluation-and-outcome-measures) | Clinical Finding |
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#evaluation-and-outcome-measures) | Functional Limitation |
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#evaluation-and-outcome-measures) | Subjective History |
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#evaluation-and-outcome-measures) | Outcome Measure Result |
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#plan-of-care-and-goals) | Goal Progress |
| HL7 FHIR (standard) | Observation; QuestionnaireResponse |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Encounter](../encounter/encounter.md) | records | Observation | 1:0..M | [health-care](../../../../industry-patterns/health-care.md) |
| [Therapy Evaluation](../encounter/therapy-visit.md) | records | Clinical Finding | 1:0..M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| [Therapy Episode](../encounter/episode-of-care.md) | has | Functional Limitation | 1:0..M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| [Therapy Episode](../encounter/episode-of-care.md) | has | Outcome Measure Result | 1:0..M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| [Therapy Goal](../care-plan/care-goal.md) | receives | Goal Progress | 1:0..M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |

## Lifecycle

- **Registered → Preliminary → Final**: the result is captured, then verified by its performer or reviewer.
- **Final → Amended** or **Corrected**: a new version replaces the value with author, time and reason; the previous version is kept.
- **Registered or Preliminary → Cancelled**: the observation was not obtained (the Patient declined the test); terminal.
- **Any → Entered in Error**: recorded for the wrong Patient or never made; kept and excluded; terminal.

## Operations

- record
- validate
- finalize
- correct
- supersede

## Integrity rules

1. An Observation identifies its Patient, observed time, code, value or an explicit reason for no value, status and source ([observation-requires-subject-time-source](../rules/observation-requires-subject-time-source.md)).
2. A final Observation is changed only by amendment or correction ([finalized-records-preserve-history](../rules/finalized-records-preserve-history.md)).
3. A scored questionnaire result records the instrument and its version; results from different versions of an instrument are not compared for change from baseline.
4. A change from baseline is computed only between results of the same instrument, scoring method and body region; whether it meets the minimal clinically important difference is judged against the value the instrument's Measure defines.
