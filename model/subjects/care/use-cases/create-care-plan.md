---
type: use-case
title: "Create Care Plan"
description: "Agree a plan for a Patient's conditions with goals, planned activities, an accountable Provider and a review date; activate it, and review and revise it over time."
tags: [health-care, canonical-model, use-case]
---

# Create Care Plan

## Goal

The Patient and the care team share one current plan that says what they are trying to achieve, what will be done and by whom, and when it will be reviewed.

## Actors

Accountable [Provider](../roles/provider.md) or [Care Coordinator](../roles/care-coordinator.md) (primary); Patient and [Related Person](../roles/related-person.md); care-team members who perform activities.

## Trigger

A new or worsening condition needs coordinated care; a chronic-care or transitional-care program enrolls the Patient; an episode starts (for therapy see [Conduct Initial Evaluation](conduct-initial-evaluation.md)).

## Preconditions

The Patient's conditions are recorded; the accountable Provider has an active role.

## Input

Conditions addressed; Patient priorities; goals with targets and dates; activities (visits, orders, education, medications); review date.

## Context

Care plans are required for Medicare chronic care management and transitional care management billing, and are a basis for home health and therapy certification. A plan nobody reviews is a common audit finding, so review dates and accountability are explicit.

## Flow

1. The Provider drafts the plan for the Patient's conditions ([Care Plan.draft](../care-plan/care-plan.md#operations)). *Rules:* [Care Plan](../care-plan/care-plan.md#integrity-rules) rule 2.
2. Goals are agreed with the Patient, each with a target and a date ([Care Plan.add-goal](../care-plan/care-plan.md#operations); [Care Goal.propose](../care-plan/care-goal.md#operations)). *Rules:* [Care Goal](../care-plan/care-goal.md#integrity-rules) rule 1.
3. Activities are planned with who performs them and when ([Care Plan.add-activity](../care-plan/care-plan.md#operations); [Planned Activity.plan](../care-plan/planned-activity.md#operations)).
4. The plan is activated with the accountable Provider and the review date ([Care Plan.activate](../care-plan/care-plan.md#operations); [Care Goal.activate](../care-plan/care-goal.md#operations)). *Rules:* [Care Plan](../care-plan/care-plan.md#integrity-rules) rules 1 and 3; [care-plan-must-identify-accountable-provider](../rules/care-plan-must-identify-accountable-provider.md).
5. The plan is shared with the Patient and the care team.
6. At the review date the Provider reviews progress and revises the plan or completes it ([Care Plan.review](../care-plan/care-plan.md#operations); [Care Plan.revise](../care-plan/care-plan.md#operations); [Care Plan.complete](../care-plan/care-plan.md#operations)). *Rules:* [Care Plan](../care-plan/care-plan.md#integrity-rules) rules 4 and 5.

## Alternatives / Conditions

- 2a. The Patient does not agree with a goal: the disagreement is recorded and the goal is changed or left out.
- 4a. The Patient declines the program: the decision is recorded; a program that needs consent (for example chronic care management) is not billed.
- 6a. The review date passes without review: the accountable Provider is reminded; the plan stays active.
- 6b. The plan was created in error or is replaced by another plan: it is revoked ([Care Plan.revoke](../care-plan/care-plan.md#operations)).

## Outcome

An active plan with goals, activities, an accountable Provider and a review date.

## Output

Care plan version; goals; planned activities.

## Postconditions

Activities performed under the plan reference the active version.

## Related Use Cases

[Conduct Encounter](conduct-encounter.md) and [Coordinate Medical Case](coordinate-medical-case.md) lead to it; [Certify Plan of Care](certify-plan-of-care.md) is the therapy form of approval.

## Invoked Entity Operations

[Care Plan.draft](../care-plan/care-plan.md#operations); [Care Plan.add-goal](../care-plan/care-plan.md#operations); [Care Plan.add-activity](../care-plan/care-plan.md#operations); [Care Plan.activate](../care-plan/care-plan.md#operations); [Care Plan.review](../care-plan/care-plan.md#operations); [Care Plan.revise](../care-plan/care-plan.md#operations); [Care Plan.complete](../care-plan/care-plan.md#operations); [Care Plan.revoke](../care-plan/care-plan.md#operations); [Care Goal.propose](../care-plan/care-goal.md#operations); [Care Goal.activate](../care-plan/care-goal.md#operations); [Planned Activity.plan](../care-plan/planned-activity.md#operations)

## Role definitions

- [Provider](../roles/provider.md)
- [Care Coordinator](../roles/care-coordinator.md)
- [Patient](../roles/patient.md)
- [Related Person](../roles/related-person.md)
