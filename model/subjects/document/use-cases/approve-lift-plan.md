---
type: use-case
title: "Approve Lift Plan"
description: "Classify a crane lift, check it against the load chart, ground, wind, and power-line limits, obtain the approvals its class requires, and release it on the day."
tags: [crane-rental, canonical-model, use-case]
---

# Approve Lift Plan

## Goal

Have a released Lift Plan version for every lift before it starts, showing that the lift is within the crane's chart for the planned configuration, the ground's bearing capacity, the wind limit, and power-line clearances, approved by everyone its classification requires.

## Actors

Lift Planner (primary); Lift Director; Engineer; Customer's or site's representative; Crane Operator.

## Trigger

A Job Order for an operated rental or managed lift is confirmed, or a material change is made to a released plan.

## Preconditions

The job has its loads, site, crane class, and (where required) an accepted Site Survey.

## Input

Load Requirements with weights and sources; Site Survey with allowable ground bearing pressure and power-line distances; crane model, configuration, and load chart; rigging; crew roles.

## Context

Lift planning. Under bare and operated rental the customer usually owns the plan; under a managed lift the provider prepares and approves it. The Rental Agreement says which ([Rental Agreement](../../agreement/agreement/rental-agreement.md#integrity-rules) rule 5).

## Flow

1. Draft the plan for the job, crane position, and configuration — [Lift Plan.draft](../controlled-document/lift-plan.md#operations).
2. Compute gross load (load, rigging, hook block, chart deductions) and percent of rated capacity at the maximum radius for the exact configuration ([Lift Plan](../controlled-document/lift-plan.md#integrity-rules) rules 3 and 4).
3. Check calculated ground bearing pressure under the specified mats against the allowable pressure from the survey (Lift Plan rule 5), record the manufacturer's wind limit for the configuration (rule 6), and the power-line distance and controls (rule 7).
4. Classify the lift — [Lift Plan.classify](../controlled-document/lift-plan.md#operations) — as standard or critical by the criteria in Lift Plan rule 1, recording the [Lift Classification](../../classification/classification/classification.md).
5. Submit the version for review — [Lift Plan.submit](../controlled-document/lift-plan.md#operations).
6. Each approver the class requires approves this version — [Lift Plan.approve](../controlled-document/lift-plan.md#operations). Enforces Lift Plan rule 2 and [Controlled Document](../controlled-document/controlled-document.md#integrity-rules) rules 2 and 3.
7. On the day, after the pre-lift meeting and with a current release for the crane's configuration, release the plan — [Lift Plan.release](../controlled-document/lift-plan.md#operations). Enforces Lift Plan rule 9 and Controlled Document rule 1.
8. When the lifts it covers are done, complete it — [Lift Plan.complete](../controlled-document/lift-plan.md#operations).

## Alternatives / Conditions

1. **Above 100% of rated capacity** (step 2): refused; choose a larger crane, a shorter radius, or another configuration, which may change the quote by change order.
2. **Allowable ground pressure unknown** (step 3): approval is refused until the ground is assessed — [Site Assessment.request](../../location/site/site-assessment.md#operations) — or an engineer specifies the support.
3. **Reviewer rejects** (step 6): [Lift Plan.reject](../controlled-document/lift-plan.md#operations); the planner revises and resubmits.
4. **Material change after approval** (any step): [Lift Plan.revise](../controlled-document/lift-plan.md#operations) creates a new version, classified and approved again (Lift Plan rule 8).
5. **Wind above the limit or ground movement during the lift**: [Lift Plan.suspend](../controlled-document/lift-plan.md#operations); work stops and resumes only when conditions are back within limits — [Lift Plan.resume](../controlled-document/lift-plan.md#operations).
6. **Different crane unit on the day** (step 7): release is refused until the plan is revised for that unit (Lift Plan rule 9).

## Outcome

A released plan version for the lift, or a recorded reason the lift cannot proceed.

## Output

Lift Plan version with classification, capacity, ground, wind, and clearance checks and its approvals.

## Postconditions

Each Lift Activity can name the plan version it followed; superseded versions are kept unchanged.

## Related Use Cases

Follows [Reserve Crane and Crew](../../scheduling/use-cases/reserve-crane-and-crew.md); runs alongside [Release Equipment for Service](../../case/use-cases/release-equipment-for-service.md).

## Invoked Entity Operations

[Lift Plan.draft](../controlled-document/lift-plan.md#operations); [Lift Plan.classify](../controlled-document/lift-plan.md#operations); [Lift Plan.submit](../controlled-document/lift-plan.md#operations); [Lift Plan.approve](../controlled-document/lift-plan.md#operations); [Lift Plan.release](../controlled-document/lift-plan.md#operations); [Lift Plan.complete](../controlled-document/lift-plan.md#operations); [Lift Plan.reject](../controlled-document/lift-plan.md#operations); [Lift Plan.revise](../controlled-document/lift-plan.md#operations); [Lift Plan.suspend](../controlled-document/lift-plan.md#operations); [Lift Plan.resume](../controlled-document/lift-plan.md#operations); [Site Assessment.request](../../location/site/site-assessment.md#operations)

## Role definitions

- [Lift Planner, Engineer, Lift Director, Crane Operator](../../../../industry-patterns/behavior/crane-rental.md#actors-and-roles)
