---
type: entity
title: "Maintenance Requirement"
---

# Maintenance Requirement

Subject: [Resources and Assets](../README.md). ABE: [Equipment Model](README.md).

## Definition and detail

A recurring maintenance, inspection, or calibration obligation defined for a class of equipment (a category or an [Equipment Model](equipment-model.md)) or for one item: what work is due, what triggers it (a calendar interval, a meter interval, a condition, or whichever comes first), and the window in which doing it counts as on time. It is configuration; the equipment-specific schedule of occurrences is the [Service Plan](../../request/request/service-plan.md) that applies it.

Logical attributes: Requirement Identifier; Applies To (Equipment Category, Equipment Model, or Equipment item); Service Type; Trigger Type (calendar, meter, condition, whichever first); Calendar Interval; Meter Type; Meter Interval; Condition Rule; Early Tolerance; Late Tolerance; Scheduling Basis (fixed, floating); Generation Lead Time; Task List or Work Instruction; Required Skills; Estimated Duration; Parts Kit; Regulatory Indicator; Version; Effective From; Effective Through; Status.

Under **fixed** scheduling the next due point is the previous due point plus the interval, whenever the work was actually done (regulated inspections and calibration). Under **floating** scheduling it is the last completion plus the interval (most wear-based servicing).

### In industries

- **Maintenance Requirement** (Equipment Service): The service schedule a dealer or service provider applies to customer equipment, for example a 250-hour service, a 1,000-hour or annual service whichever first, and a yearly statutory inspection, with the task list and parts kit of each.
- **Maintenance Requirement** (Manufacturing): Preventive maintenance of Machine Assets and calibration of Tools and gauges; a gauge past its calibration due date may not be used to accept product.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/equipment-service.md](../../../../industry-patterns/equipment-service.md#maintenance-requirement-standard) | Maintenance Requirement (Standard) |
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#maintenance-requirement) | Maintenance Requirement |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Maintenance Requirement | applies to | [Equipment Model](equipment-model.md) | M:1 | [equipment-service](../../../../industry-patterns/equipment-service.md) |
| [Service Plan](../../request/request/service-plan.md) | applies | Maintenance Requirement | M:1 | [equipment-service](../../../../industry-patterns/equipment-service.md) |

## Lifecycle

- **Draft → Active**: the service manager or reliability engineer approves it; plans start generating occurrences from it.
- **Active → Superseded**: a new version takes effect; occurrences already generated keep their version. Terminal.
- **Active → Retired**: the obligation no longer applies. Terminal.

## Operations

- define
- activate
- evaluate-due
- supersede
- retire

## Integrity rules

1. An active requirement has at least one trigger; a whichever-first requirement has both a calendar interval and a meter interval, and is due at the earlier of the two.
2. An occurrence completed inside its window (due point minus early tolerance to due point plus late tolerance; default plus or minus 10 percent of the interval) is on time. After the late tolerance it is overdue; equipment with an overdue regulated requirement may not be released for use or rental until the work is done.
3. Under fixed scheduling, work done early does not move the next due point; under floating scheduling the next due point is computed from the actual completion date or accepted meter reading.
4. A meter-triggered occurrence is projected to a date from the [Equipment Meter](equipment-meter.md)'s average daily use, and only accepted readings count. An occurrence is generated when its projected due date falls within the generation lead time (default 14 days).
5. One equipment item has at most one open occurrence per requirement; the next is generated only after the open one is completed or cancelled.
6. When requirements for the same service type exist at several levels, the most specific applies: the equipment item's over the model's over the category's.
7. A requirement whose interval is changed by a new version applies the new interval from the next occurrence; the history of completed occurrences is kept.
