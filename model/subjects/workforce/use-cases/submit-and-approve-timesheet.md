---
type: use-case
title: "Submit and Approve Timesheet"
description: "Record a week's time, submit the Timesheet, approve it line by line, and lock it with the bill and cost rates applied."
tags: [professional-services, canonical-model, use-case]
---

# Submit and Approve Timesheet

## Goal

Get every Professional's time for the week recorded against the right work, approved by the people responsible for that work, and valued at the right rates, so billing, cost, payroll, and utilization can rely on it.

## Actors

Professional; Project Manager or delegate (approves the Project's lines); line manager (approves absence and non-project time).

## Trigger

The end of the timesheet period (by default weekly).

## Preconditions

The Professional has hard-booked Assignments on the Projects they record to, or the Projects are open for time entry by any Professional.

## Input

Time Entries per day: Project, Task, hours, billable indicator, activity code, narrative; absence and non-billable time.

## Context

Time and Expense. Approval locks the entry and fixes its rates; later corrections are reversals.

## Flow

1. The Professional records the week's time ([Time Entry.record](../time-entry/time-entry.md#operations)); entries against closed Tasks, future dates, or Projects they are not booked on are refused.
2. The Professional submits the Timesheet by its due date ([Timesheet.submit](../time-entry/timesheet.md#operations)); where complete timesheets are required, it must reach the expected hours.
3. Each Project's lines go to that Project's approver, who approves or rejects them with a reason ([Timesheet.approve](../time-entry/timesheet.md#operations), [Timesheet.reject](../time-entry/timesheet.md#operations)).
4. On approval each billable entry takes its bill rate by the Engagement's precedence, and its cost rate ([Engagement.determine-bill-rate](../../agreement/agreement/engagement.md#operations)); it becomes unbilled work in progress.
5. When every line is approved, the Timesheet is Approved; when the period closes, it is Locked ([Timesheet.lock](../time-entry/timesheet.md#operations)).

## Alternatives / Conditions

1. **Rejected line**: the Professional corrects and resubmits ([Time Entry.correct](../time-entry/time-entry.md#operations)); other approved lines stay approved.
2. **Recall before approval**: the Professional recalls the Timesheet to change it ([Timesheet.recall](../time-entry/timesheet.md#operations)).
3. **Late timesheet**: after the due date the Professional's manager is notified (Timesheet rule 2); the week's time is not billed until approved.
4. **Correction after approval**: the entry is reversed and a new one recorded with a reason ([Time Entry.reverse](../time-entry/time-entry.md#operations)); if already billed, it is credited and rebilled ([Time Entry.transfer](../time-entry/time-entry.md#operations)).
5. **Approver is the Professional themself**: routed to the next approver (Timesheet rule 4).
6. **Time at risk**: time on an Engagement not yet signed is approved but held unbilled (Engagement rule 1).

## Outcome

An Approved Timesheet whose entries carry applied bill and cost rates and a billing status.

## Output

Approved hours by Project and Task; unbilled work in progress; utilization for the week.

## Postconditions

Approved entries are locked; they are available to [Bill Engagement](../../agreement/use-cases/bill-engagement.md) and to revenue recognition.

## Business rules enforced

[Time Entry](../time-entry/time-entry.md#integrity-rules) rules 1–6; [Timesheet](../time-entry/timesheet.md#integrity-rules) rules 1–6; [Staffing Request](../staffing-request/staffing-request.md#integrity-rules) rule 6; [Engagement](../../agreement/agreement/engagement.md#integrity-rules) rules 1, 2; [Project](../../work/project/project.md#integrity-rules) rule 1.

## Related Use Cases

[Staff Project](staff-project.md); [Bill Engagement](../../agreement/use-cases/bill-engagement.md).
