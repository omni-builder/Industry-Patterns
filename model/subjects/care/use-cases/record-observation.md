---
type: use-case
title: "Record Observation"
description: "Record a measurement, finding, questionnaire score or result with its Patient, time, code, value and source, finalize it, and correct it without losing history."
tags: [health-care, canonical-model, use-case]
---

# Record Observation

## Goal

Every clinical fact used for decisions, progress or billing is recorded once, attributable and comparable over time.

## Actors

[Provider](../roles/provider.md) or other clinical staff (primary); the Patient (patient-reported questionnaires, home readings); devices and laboratories (external sources).

## Trigger

A measurement is taken, a finding made, a questionnaire completed, or a result received.

## Preconditions

The Patient is identified; the source is known (who, or which device or laboratory).

## Input

Code, value with unit or a reason for no value, observed time, method, body site, performer or device, related encounter.

## Context

Observations are reused far from where they were taken: in progress reports, quality measures, goal checks and payer reviews. Scored questionnaires (outcome measures) are comparable only within the same instrument and version. Results from outside laboratories arrive as preliminary and then final, and corrections must replace values without hiding that the earlier value was seen.

## Flow

1. The observation is recorded against the Patient and, where it applies, the encounter ([Observation.record](../observation/observation.md#operations)). *Rules:* [Observation](../observation/observation.md#integrity-rules) rule 1; [observation-requires-subject-time-source](../rules/observation-requires-subject-time-source.md).
2. The system checks the value against the code's unit and plausible range and the instrument's scoring ([Observation.validate](../observation/observation.md#operations)). *Rules:* [Observation](../observation/observation.md#integrity-rules) rule 3.
3. Where a baseline exists, the change from baseline is computed and compared with the instrument's minimal clinically important difference. *Rules:* [Observation](../observation/observation.md#integrity-rules) rule 4.
4. The observation is finalized by the responsible clinician ([Observation.finalize](../observation/observation.md#operations)).

## Alternatives / Conditions

- 2a. The value is outside the plausible range: it is confirmed or re-measured before finalizing.
- 2b. A critical value from a laboratory: the ordering Provider is notified within the organization's time limit and the notification recorded.
- 4a. A final value is wrong: it is corrected, keeping the original and the reason ([Observation.correct](../observation/observation.md#operations)). *Rules:* [finalized-records-preserve-history](../rules/finalized-records-preserve-history.md).
- 4b. A newer result replaces an earlier one (a final laboratory result after a preliminary): the earlier one is superseded ([Observation.supersede](../observation/observation.md#operations)).
- 1a. Patient-reported or device data: the source is recorded as the Patient or the device, and a clinician reviews it before it is used for decisions.

## Outcome

A final, attributable observation.

## Output

Observation with status, value, time and source; change from baseline where it applies.

## Postconditions

Corrections keep history; downstream uses (goals, progress reports, quality measures) see the current value.

## Related Use Cases

[Conduct Encounter](conduct-encounter.md), [Conduct Initial Evaluation](conduct-initial-evaluation.md) and [Report Therapy Progress](report-therapy-progress.md) record observations.

## Invoked Entity Operations

[Observation.record](../observation/observation.md#operations); [Observation.validate](../observation/observation.md#operations); [Observation.finalize](../observation/observation.md#operations); [Observation.correct](../observation/observation.md#operations); [Observation.supersede](../observation/observation.md#operations)

## Role definitions

- [Provider](../roles/provider.md)
- [Patient](../roles/patient.md)
