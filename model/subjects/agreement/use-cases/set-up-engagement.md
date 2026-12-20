---
type: use-case
title: "Set Up Engagement"
description: "Contract a professional-services Engagement (statement of work), open its Project with an approved budget, and make it ready for staffing, time, and billing."
tags: [professional-services, canonical-model, use-case]
---

# Set Up Engagement

## Goal

Turn a won proposal into a contracted Engagement with its contract type, rates, billing schedule, and revenue method fixed, and an Active Project with a baseline budget that time and staffing can be recorded against.

## Actors

Engagement Partner (accountable); Engagement Manager or Project Manager; Client signatory; Finance (project accountant).

## Trigger

The Client agrees to a proposal, or asks to start work before signing.

## Preconditions

The Client exists and is not on credit hold; a master [Service Agreement](../agreement/agreement.md) is in force when the firm works under one; for a legal matter, the conflicts check has cleared.

## Input

Scope and deliverables; contract type (time and materials, capped, fixed fee, milestone, retainer); fee, cap, or retainer amount; rate card and any negotiated rates; billing frequency and milestones; expense policy; payment terms; Client acceptance authorities; start and end dates; the budget by phase and role.

## Context

Engagement and Project Setup. The contract type decides billing and revenue for the Engagement's whole life; changes later need a Change Order.

## Flow

1. The Engagement Manager records the proposed Engagement under the Client and Service Agreement, with contract type, value, rate card, billing schedule, expense policy, and revenue recognition method ([Engagement.propose](../agreement/engagement.md#operations)).
2. The billing milestones are entered for a fixed-fee or milestone Engagement, each with its amount and condition (a Deliverable's acceptance or a date); they add up to the fee.
3. The Client signs; the Engagement is Contracted ([Engagement.contract](../agreement/engagement.md#operations)).
4. The Project Manager drafts the Project Budget by phase and role, and the Engagement Partner approves it as the baseline ([Project Budget.draft](../../work/project/project-budget.md#operations), [Project Budget.submit](../../work/project/project-budget.md#operations), [Project Budget.approve](../../work/project/project-budget.md#operations)).
5. The Project is approved and activated for time ([Project.approve](../../work/project/project.md#operations), [Project.activate](../../work/project/project.md#operations)); the Engagement becomes Active ([Engagement.activate](../agreement/engagement.md#operations)).
6. Staffing Requests are raised from the budget's role lines (see [Staff Project](../../workforce/use-cases/staff-project.md)).

## Alternatives / Conditions

1. **Client asks to start before signing**: the Engagement Partner approves an at-risk start with an expected signing date; time is recorded but held unbilled, and the start is reviewed if still unsigned after 30 days (Engagement rule 1).
2. **Retainer required**: the advance is invoiced on contracting; once received it is held as a contract liability and drawn down by later invoices (Engagement rule 6).
3. **Milestones do not add up to the fee at step 2**: the Engagement cannot be contracted until they do (Engagement rule 4).
4. **Several workstreams**: one Project per workstream, each with its own budget and manager, under the one Engagement.
5. **The Client declines**: the Engagement is recorded as Lost; any at-risk time is written off to the firm.

## Outcome

A Contracted, Active Engagement and an Active Project with a baseline budget.

## Output

Engagement number and version; Project number; billing schedule; budget baseline.

## Postconditions

Time can be recorded against the Project's open Tasks by booked Professionals; billing and revenue follow the Engagement's contract type and method.

## Business rules enforced

[Engagement](../agreement/engagement.md#integrity-rules) rules 1, 4, 6, 10; [Project](../../work/project/project.md#integrity-rules) rule 3; [Project Budget](../../work/project/project-budget.md#integrity-rules) rules 1, 2.

## Related Use Cases

Followed by [Staff Project](../../workforce/use-cases/staff-project.md), [Submit and Approve Timesheet](../../workforce/use-cases/submit-and-approve-timesheet.md), and [Bill Engagement](bill-engagement.md).
