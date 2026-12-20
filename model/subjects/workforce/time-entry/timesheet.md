---
type: entity
title: "Timesheet"
---

# Timesheet

Subject: [Workforce](../README.md). ABE: [Time Entry](README.md).

## Definition and detail

A person's record of time for a period (a day, a shift, or a week), made up of [Time Entries](time-entry.md) and submitted and approved as a whole before the time is paid, charged, or billed. Approval applies to the Timesheet; each Time Entry on it carries the date, type of time, and hours.

Logical attributes: Timesheet Identifier; Worker; Period Start; Period End; Total Hours; Expected Hours (the Worker's standard hours for the period, less holidays); Submitted At; Submission Due; Approval Status; Approved By; Approved At.

### In industries

- **Timesheet** (Crane Rental): A person's recorded working, travel, standby, overtime, or allowance time on a Job Order for a work date, approved before the time becomes charges. Attributes: Timesheet Identifier; Person; Job Order; Work Date; Approval Status; Approved By. Each kind of time on it (Time Type; Start Time; End Time; Hours) is a Time Entry.
- **Timesheet** (Professional Services): A Professional's weekly record of billable, non-billable, and absence time across Projects. Each project's lines are approved by that project's manager (or delegate), and the Timesheet is approved when every line is; complete timesheets are what billing, payroll for hourly staff, and utilization depend on. Attributes: Timesheet Identifier; Professional; Week Start; Week End; Total Hours; Billable Hours; Expected Hours; Submission Due; Approval Status.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/crane-rental-orchestration.md](../../../../industry-patterns/crane-rental-orchestration.md#timesheet) | Timesheet |
| [industry-patterns/professional-services.md](../../../../industry-patterns/professional-services.md#timesheet) | Timesheet |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Timesheet | contains | [Time Entry](time-entry.md) | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| [Professional](../worker/worker.md) | submits | Timesheet | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| Timesheet | receives | [Approval](../../case/decision/approval.md) | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |

## Lifecycle

- **Open → Submitted**: the Worker submits it for the period.
- **Submitted → Approved**: every line is approved by its approver.
- **Submitted → Rejected → Open**: a line is rejected with a reason; the Worker corrects and resubmits.
- **Submitted → Open**: the Worker recalls it before any line is approved.
- **Approved → Locked**: the accounting or payroll period containing it is closed; later corrections go into an open period as reversing entries.

## Operations

- submit
- recall
- approve
- reject
- lock

## Integrity rules

1. One Timesheet per Worker per period; periods do not overlap.
2. A Timesheet is submitted by its Submission Due date (by default the first business day after the period ends); a Timesheet not submitted by then is reported to the Worker's manager.
3. Where the business requires complete timesheets, a Timesheet is submitted only when its Total Hours, including absence and non-billable time, reach the Worker's Expected Hours for the period.
4. Nobody approves their own time; each line is approved by the approver responsible for the work it is recorded against.
5. A Timesheet is Approved only when every line on it is approved; an approved Timesheet's entries are locked (see [Time Entry](time-entry.md) rule 5).
6. A Timesheet in a closed period is Locked and cannot be reopened; corrections are reversing entries in the current period.
