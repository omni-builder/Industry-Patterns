---
type: entity
title: "Service Level Clock"
---

# Service Level Clock

Subject: [Work and Projects](../README.md). ABE: [Work Effort](README.md).

## Definition and detail

The running measure of one service level target for one piece of work: for example the response, arrival, or restore target of a work order or request. It records when the clock started, the target it runs against, every pause and why, when it stopped, and whether the target was met. The target itself is defined by a [Service Level Agreement](../../agreement/agreement/service-level-agreement.md); the clock is its application to one case.

Logical attributes: Clock Identifier; Measured Work (work order, request, or incident); Service Level Agreement; Target Type (response, arrival on site, restore, resolution); Priority; Calendar (around the clock, or business hours of the service site); Started At; Target At; Pauses (start, end, reason); Paused Duration; Stopped At; Elapsed Business Time; Warning At; Status.

### In industries

- **Service Level Clock** (Equipment Service): The response, arrival-on-site, and restore clocks of a [Service Work Order](service-work-order.md) under the customer's service contract, for example a 4-hour on-site and 8-hour restore commitment for priority 1 breakdowns during business hours.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/equipment-service.md](../../../../industry-patterns/equipment-service.md#service-level-clock-standard) | Service Level Clock (Standard) |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Service Work Order](service-work-order.md) | is measured by | Service Level Clock | 1:M | [equipment-service](../../../../industry-patterns/equipment-service.md) |
| Service Level Clock | measures against | [Service Level Agreement](../../agreement/agreement/service-level-agreement.md) | M:1 | [equipment-service](../../../../industry-patterns/equipment-service.md) |

## Lifecycle

- **Running ↔ Paused**: a pause condition the agreement allows starts or ends.
- **Running → Met**: the measured event (first response, arrival, restore) happens at or before the target time. Terminal.
- **Running → Breached**: the target time passes. The clock keeps recording until the measured event happens; Breached is final.
- **Running or Paused → Cancelled**: the work is cancelled, or the target no longer applies because the priority or coverage changed and a new clock replaces it. Terminal.

## Operations

- start
- pause
- resume
- stop
- recalculate

## Integrity rules

1. A clock starts when the work is logged, not when it is accepted or scheduled, and uses the target for the priority and entitlement in force at that moment.
2. Elapsed time counts only time inside the agreement's calendar; for business-hours coverage, the business hours at the service site's time zone.
3. A clock pauses only for a reason the agreement lists (typically: awaiting customer response, customer-requested later appointment, no access caused by the customer). Awaiting parts does not pause a clock unless the agreement says so. Each pause records its start, end, and reason.
4. A priority change recalculates the target from the original start with the new priority's target; the change, who made it, and the old target are recorded.
5. Met or Breached is derived from the stop time and the pause-adjusted target time, and is not edited. An agreed exemption (for example a force majeure event) is recorded beside the result with its approver; it does not change it.
6. A warning is raised when elapsed time reaches the warning threshold (default 75 percent of the target), so that dispatch can act before the breach.
