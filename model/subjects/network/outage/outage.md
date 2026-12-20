---
type: entity
title: "Outage"
---

# Outage

Subject: [Service Provisioning and Networks](../README.md). ABE: [Outage](README.md).

Specializes: [Incident](../../case/case/incident.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

A confirmed period of service unavailability or material degradation, planned (maintenance) or unplanned.

Logical attributes: Outage Identifier; Outage Type; Planned Indicator; Status; Start Time; Confirmed At; Restored At; End Time; Cause; Affected Domain; Affected Area; Notification Sent At; Regulatory Report Reference.

Rule: Alarm, Trouble Ticket, Incident, Outage, Service Impact, and SLA violation are related but distinct concepts.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#outage) | Outage |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Outage | causes | [Service Impact](service-impact.md) | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |

## Lifecycle

- **Suspected → Confirmed**: correlation or field check confirms customer-affecting loss or degradation.
- **Confirmed → Restored**: service is back for all affected customers; the restoration time is the end of the SLA outage period.
- **Restored → Closed**: cause, impact, credits, and any regulatory report are complete. Terminal.
- Planned outages start **Scheduled** and move to Confirmed at the window start.

## Operations

- confirm
- schedule
- restore
- close

## Integrity rules

1. The outage period used for SLA credits runs from the earlier of the first customer report or the confirming alarm to the restoration time, not to closure.
2. A planned outage affecting customers requires notice before the window (default 5 business days for business customers under the SLA, or the regulator's period); work started without the notice is treated as unplanned for SLA purposes.
3. An outage exceeding the regulator's threshold of affected users or duration is reported to the regulator within the required time, and the report reference is kept.
