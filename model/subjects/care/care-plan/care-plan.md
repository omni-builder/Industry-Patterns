---
type: entity
title: "Care Plan"
---

# Care Plan

Subject: [Health Care](../README.md). ABE: [Care Plan](README.md).

## Definition and detail

An organized, versioned set of goals and planned activities for one Patient, addressing one or more conditions, for which an accountable Provider or care coordinator answers.

Logical attributes: Care Plan Identifier; Care Plan Type; Care Plan Status; Patient; Conditions addressed; Episode of Care; Accountable Provider or Coordinator; Author; Start Date; End Date; Review Due Date; Version; Previous Version reference; Description.

Specializations: [Therapy Plan of Care](therapy-plan-of-care.md) (a therapy plan certified for a period by a physician or non-physician practitioner).

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#care-plan) | Care Plan |
| HL7 FHIR (standard) | CarePlan |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Care Plan | targets | [Care Goal](care-goal.md) | 1:0..M | [health-care](../../../../industry-patterns/health-care.md) |
| Care Plan | contains | [Planned Activity](planned-activity.md) | 1:0..M | [health-care](../../../../industry-patterns/health-care.md) |
| Care Plan | concerns | [Patient](../patient/patient.md) | M:1 | [health-care](../../../../industry-patterns/health-care.md) |
| Care Plan | addresses | [Condition](../observation/condition.md) | M:M | [health-care](../../../../industry-patterns/health-care.md) |
| Care Plan | belongs to | [Episode of Care](../encounter/episode-of-care.md) | M:0..1 | [health-care](../../../../industry-patterns/health-care.md) |
| Care Plan | replaces | Care Plan | 0..1:0..1 | [health-care](../../../../industry-patterns/health-care.md) |
| [Care Team](../encounter/care-team.md) | supports | Care Plan | M:M | [health-care](../../../../industry-patterns/health-care.md) |

## Lifecycle

- **Draft → Active**: the accountable Provider or coordinator activates the plan after the Patient (or representative) has agreed to it.
- **Active → On Hold** and back: activities pause (hospital admission, Patient request).
- **Active → Revised**: a change to goals or activities is made as a new version; the previous version becomes Superseded and is kept.
- **Active → Completed**: the goals are met or the period ends; terminal.
- **Active or On Hold → Revoked**: the plan is stopped before completion (Patient withdraws, care transferred); terminal.
- **Any → Entered in Error**; terminal.

## Operations

- draft
- activate
- add-goal
- add-activity
- review
- revise
- complete
- revoke

## Integrity rules

1. An active Care Plan identifies an accountable Provider or care coordinator and a review date ([care-plan-must-identify-accountable-provider](../rules/care-plan-must-identify-accountable-provider.md)).
2. A Care Plan concerns exactly one Patient, and every Condition it addresses belongs to that Patient.
3. A plan cannot be activated without at least one goal and one planned activity.
4. Only one version of a plan is active on any date; an activity performed under the plan references the version active when it was performed.
5. A plan past its review date without review is flagged to its accountable Provider; it stays active.
