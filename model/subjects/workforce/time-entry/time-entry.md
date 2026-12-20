---
type: entity
title: "Time Entry"
---

# Time Entry

Subject: [Workforce](../README.md). ABE: [Time Entry](README.md).

Also known as: Time Entry (Equipment Service), Labor Entry (Manufacturing), Time Entry (Professional Services).

## Definition and detail

A record of the time a person spent on work on a given date, by type of time, against the work, order, or project it was spent on. Time Entries for a period may be submitted and approved together on a [Timesheet](timesheet.md).

Logical attributes: Time Entry Identifier; Worker; Work Date; Time Type; Start Time; End Time; Hours Worked; Billable Indicator; Work Reference; Work Description; Time Entry Status.

### In industries

- **Time Entry** (Professional Services): Hours a Professional records against a Project or Task, billable or not, as the basis for time-based billing and utilization. Attributes: Time Entry Identifier; Work Date; Hours Worked; Billable Indicator; Time Entry Status; Work Description.
- **Time Entry** (Equipment Service): Labor recorded by a Technician against a request and optionally a Work Effort: date, hours, billable flag, and approval lifecycle.
- **Labor Entry** (Manufacturing): A Person's recorded production time or activity. Attributes: Labor Entry Identifier; Operator; Role; Operation Execution; Start Time; End Time; Hours; Time Type; Approval Status.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/equipment-service.md](../../../../industry-patterns/equipment-service.md#time-entry) | Time Entry |
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#labor-entry) | Labor Entry |
| [industry-patterns/professional-services.md](../../../../industry-patterns/professional-services.md#detailed-logical-model) | Time Entry |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Project](../../work/project/project.md) | receives | Time Entry | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| [Task](../../work/work-effort/work-effort.md) | is supported by | Time Entry | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| [Professional](../worker/worker.md) | records | Time Entry | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
