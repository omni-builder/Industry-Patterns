---
type: entity
title: "Medical Case"
---

# Medical Case

Subject: [Health Care](../README.md). ABE: [Encounter](README.md).

Specializes: [Case](../../case/case/case.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

A managed body of work concerning a Patient's condition, event, investigation, authorization, or service need.

Logical attributes: Case Identifier; Case Type (care management, utilization review, injury or liability case, transition of care); Case Status; Patient; Opened Date; Closed Date; Priority; Case Reason; Case Manager; Outcome.

Examples: a care-management case for a high-risk Patient, a workers' compensation injury case with an employer and adjuster, a transition from hospital to home care.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#medical-case) | Medical Case |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Medical Case | concerns | [Patient](../patient/patient.md) | M:1 | [health-care](../../../../industry-patterns/health-care.md) |
| [Care Team](care-team.md) | supports | Medical Case | M:M | [health-care](../../../../industry-patterns/health-care.md) |

## Lifecycle

- **Open → Assigned**: a case manager accepts it.
- **Assigned → Investigating**: evidence, requests and decisions are gathered.
- **Investigating → Decision Required → Resolved**: the decision is recorded with its outcome and evidence.
- **Resolved → Closed**: follow-up tasks are complete; terminal unless reopened.
- **Closed → Open** (reopened): new information about the same matter arrives.
- **Open or Assigned → Closed** with a cancellation reason when the case was opened in error or is no longer needed.

## Operations

- open
- assign
- add-evidence
- resolve
- close
- reopen

## Integrity rules

1. A Medical Case concerns exactly one Patient.
2. A case cannot be resolved without a recorded outcome, decision reason and supporting evidence ([case-resolution-requires-evidence](../rules/case-resolution-requires-evidence.md)); an administrative closure records a cancellation reason instead.
