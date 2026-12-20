---
type: entity
title: "Care Goal"
---

# Care Goal

Subject: [Health Care](../README.md). ABE: [Care Plan](README.md).

Also known as: Therapy Goal (Physical Therapy).

## Definition and detail

A desired health or care outcome for a Patient, stated so that achievement can be judged: what is measured, from which baseline, to which target, by when.

Logical attributes: Goal Identifier; Goal Description; Goal Category; Lifecycle Status; Achievement Status; Priority; Target Measure; Baseline Value and Date; Target Value; Target Date; Addressed Condition; Expressed By (Patient, Provider); Outcome references.

### In industries

- **Therapy Goal** (Physical Therapy): A functional goal, short-term or long-term, usually tied to a standardized outcome measure or a functional task (for example "ascend 12 stairs reciprocally without rail in 6 weeks", or a Lower Extremity Functional Scale improvement of at least 9 points, its minimal clinically important difference). Long-term goals belong to the certified [Therapy Plan of Care](therapy-plan-of-care.md), and each goal addresses a functional limitation recorded in the evaluation. Attributes: Goal Identifier; Goal Term (short or long); Functional Activity; Outcome Measure; Baseline; Target; Target Date; Achievement Status; Last Assessed Date.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#care-goal) | Care Goal |
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#therapy-goal) | Therapy Goal |
| HL7 FHIR (standard) | Goal |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Care Plan](care-plan.md) | targets | Care Goal | 1:0..M | [health-care](../../../../industry-patterns/health-care.md) |
| [Plan of Care](therapy-plan-of-care.md) | contains | Therapy Goal | 1:1..M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| Therapy Goal | receives | [Goal Progress](../observation/observation.md) | 1:0..M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| [Intervention Delivery](../observation/procedure.md) | supports | Therapy Goal | M:M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |

## Lifecycle

Lifecycle status and achievement status are independent: a goal can be active and worsening.

- **Proposed → Active**: agreed with the Patient and added to an active plan.
- **Active → On Hold** and back.
- **Active → Completed**: achievement status is achieved, not achieved, or partially achieved at the target date or at discharge; terminal.
- **Active → Cancelled**: no longer relevant (the plan changed); terminal.
- Achievement status moves among in progress, improving, no change, worsening, achieved, not achieved, each change backed by a measurement.

## Operations

- propose
- activate
- record-progress
- complete
- cancel

## Integrity rules

1. A goal cannot be activated without a target measure, a target value or a stated qualitative criterion, and a target date.
2. An achievement status of achieved or not achieved must reference the measurement or observation it was judged on, compared with the baseline, and the date of that judgment.
