---
type: entity
title: "Time Entry"
---

# Time Entry

Subject: [Workforce](../README.md). ABE: [Time Entry](README.md).

Also known as: Time Entry (Equipment Service), Labor Entry (Manufacturing), Time Entry (Professional Services).

## Definition and detail

A record of the time a person spent on work on a given date, by type of time, against the work, order, or project it was spent on. Time Entries for a period may be submitted and approved together on a [Timesheet](timesheet.md).

Logical attributes: Time Entry Identifier; Worker; Work Date; Time Type; Start Time; End Time; Hours Worked; Billable Indicator; Work Reference; Work Description; Time Entry Status; Reverses (the entry it corrects).

Approval status and, where time is billed, billing status are separate dimensions: an approved entry can be unbilled, billed, on hold, or written off.

### In industries

- **Time Entry** (Professional Services): Hours a Professional records against a Project and Task, billable or not, as the basis for time-based billing, cost, revenue, and utilization. At approval it takes the bill rate and cost rate that apply (see [Engagement](../../agreement/agreement/engagement.md) rule 2), and from then carries a billing status: Unbilled, Billed, On Hold, Written Off, or Non-billable. Attributes: Time Entry Identifier; Work Date; Hours Worked; Billable Indicator; Activity Code; Time Entry Status; Billing Status; Bill Rate Applied; Rate Source; Cost Rate; Billed Hours; Invoice Reference; Work Description (the narrative the Client sees on the invoice).
- **Time Entry** (Equipment Service): Labor recorded by a Technician against a Service Work Order and optionally a Work Effort: date, hours, rate type (normal, overtime, call-out), billable flag, and approval lifecycle. Travel time may be recorded from dispatch (the technician setting off) to arrival, as its own entry type; approved time is the basis of labor [Service Charges](../../finance/invoice/charge.md).
- **Labor Entry** (Manufacturing): A Person's recorded production time or activity. Attributes: Labor Entry Identifier; Operator; Role; Operation Execution; Start Time; End Time; Hours; Time Type; Approval Status.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/equipment-service.md](../../../../industry-patterns/equipment-service.md#time-entry) | Time Entry |
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#labor-entry) | Labor Entry |
| [industry-patterns/professional-services.md](../../../../industry-patterns/professional-services.md#time-entry) | Time Entry |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Project](../../work/project/project.md) | receives | Time Entry | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| [Task](../../work/work-effort/work-effort.md) | is supported by | Time Entry | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| [Professional](../worker/worker.md) | records | Time Entry | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| [Timesheet](timesheet.md) | contains | Time Entry | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| Time Entry | produces | [Billing Event](../../finance/invoice/charge.md) | 1:0..1 | [professional-services](../../../../industry-patterns/professional-services.md) |
| Time Entry | is recorded by | [Technician](../worker/worker.md) | M:1 | [equipment-service](../../../../industry-patterns/equipment-service.md) |

## Lifecycle

- **Draft → Submitted**: submitted with its Timesheet.
- **Submitted → Approved**: the approver for its work accepts it.
- **Submitted → Rejected → Draft**: returned with a reason for correction and resubmission.
- **Approved → Reversed**: a later correction reverses it with an entry of the opposite sign; the original stays on record.

Approved entries are locked; Reversed is terminal.

## Operations

- record
- correct
- transfer
- reverse

## Integrity rules

1. Hours Worked is greater than zero, and a Worker's entries for one date add up to no more than 24 hours.
2. Time is not recorded for a future date, except planned absence where the business records it in advance.
3. An entry belongs to exactly one Timesheet, the one for the period containing its Work Date.
4. An entry is recorded only against work that is open for time (an Active Project and open Task, an open order or request); time against closed work is refused.
5. An Approved entry is never edited. A correction (other hours, another project or task, a different billable flag) reverses it and records a new entry, with the reason and the person who made it.
6. In time-based billing, an entry already billed is moved to other work only by reversing it and its billing (a credit on the invoice it was billed on) before recording it again.
7. Time recorded by a Worker of one legal entity on work owned by another is valued at the agreed intercompany rate, so the owning entity bears the cost and the employing entity is reimbursed.
