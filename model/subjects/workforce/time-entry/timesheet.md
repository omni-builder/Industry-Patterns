---
type: entity
title: "Timesheet"
---

# Timesheet

Subject: [Workforce](../README.md). ABE: [Time Entry](README.md).

## Definition and detail

A person's record of time for a period (a day, a shift, or a week), made up of [Time Entries](time-entry.md) and submitted and approved as a whole before the time is paid, charged, or billed. Approval applies to the Timesheet; each Time Entry on it carries the date, type of time, and hours.

Logical attributes: Timesheet Identifier; Worker; Period Start; Period End; Total Hours; Submitted At; Approval Status; Approved By; Approved At.

### In industries

- **Timesheet** (Crane Rental): A person's recorded working, travel, standby, overtime, or allowance time on a Job Order for a work date, approved before the time becomes charges. Attributes: Timesheet Identifier; Person; Job Order; Work Date; Approval Status; Approved By. Each kind of time on it (Time Type; Start Time; End Time; Hours) is a Time Entry.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/crane-rental-orchestration.md](../../../../industry-patterns/crane-rental-orchestration.md#timesheet) | Timesheet |
