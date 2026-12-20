---
type: use-case
title: "Staff Project"
description: "Fill a Project's staffing needs by booking Professionals soft or hard, within their capacity and skills."
tags: [professional-services, canonical-model, use-case]
---

# Staff Project

## Goal

Put the right Professionals on a Project for the hours and dates its budget needs, committing their time only when the work is won and they have the capacity.

## Actors

Project Manager (requests); Resource Manager (books); Professional (informed); Engagement Partner (approves over-allocation in contention).

## Trigger

A Project's budget role lines need people, a pipeline opportunity needs tentative staffing, or a booked Professional becomes unavailable.

## Preconditions

The Project exists (Proposed for pipeline work, Approved or Active for won work).

## Input

Role, level, skills, hours or allocation, dates, location, billable indicator, proposed bill rate, probability for unsigned work.

## Context

Resource Management. Soft bookings show planned demand; hard bookings commit capacity and allow time entry.

## Flow

1. The Project Manager raises a Staffing Request from the budget's role line ([Staffing Request.open](../staffing-request/staffing-request.md#operations)).
2. The Resource Manager searches Professionals with the required skills and qualifications and free capacity for the dates, and proposes candidates ([Staffing Request.propose-candidate](../staffing-request/staffing-request.md#operations)).
3. Proposed candidates are booked soft so the Project Manager can choose ([Staffing Request.soft-book](../staffing-request/staffing-request.md#operations)).
4. Once the Engagement is Contracted (or an at-risk start approved), the chosen candidate is booked hard as a Project Assignment with role, hours, dates, and any assignment-specific bill rate ([Staffing Request.hard-book](../staffing-request/staffing-request.md#operations)); the other soft bookings are released.
5. The Professional is told of the assignment and can record time on the Project from its start date.

## Alternatives / Conditions

1. **No one with the required skills is free**: the request stays Open; the Resource Manager proposes a substitute at another level, a subcontractor, or a later start, and the Project Manager decides.
2. **Hard booking would exceed the Professional's capacity**: refused unless the Resource Manager overrides it with a reason (Staffing Request rule 2).
3. **A required certification is expired**: the candidate is not booked (Staffing Request rule 3).
4. **Pipeline work lost**: all its soft bookings are released ([Staffing Request.release](../staffing-request/staffing-request.md#operations), [Staffing Request.cancel](../staffing-request/staffing-request.md#operations)).
5. **Booked Professional leaves or is moved**: their remaining hard booking is released and a new Staffing Request raised for the remainder.

## Outcome

The Staffing Request is Filled (or Partially Filled) by hard-booked Project Assignments.

## Output

Project Assignments with role, hours, dates, and booking type; updated capacity and utilization forecast.

## Postconditions

Booked Professionals can record time on the Project; their capacity shows the commitment.

## Business rules enforced

[Staffing Request](../staffing-request/staffing-request.md#integrity-rules) rules 1–6; [Worker Skill](../worker/worker-skill.md#integrity-rules) rule 1; [Engagement](../../agreement/agreement/engagement.md#integrity-rules) rule 1.

## Related Use Cases

Preceded by [Set Up Engagement](../../agreement/use-cases/set-up-engagement.md); followed by [Submit and Approve Timesheet](submit-and-approve-timesheet.md).
