---
type: entity
title: "Alarm"
---

# Alarm

Subject: [Service Provisioning and Networks](../README.md). ABE: [Outage](README.md).

## Definition and detail

A system-generated indication of a resource, service, capacity, configuration, or environmental condition.

Logical attributes: Alarm Identifier; Alarm Type; Perceived Severity; Alarm Status; Raised At; Acknowledged At; Acknowledged By; Cleared At; Resource; Probable Cause; Specific Problem; Correlation Reference; Root Cause Indicator; Planned Work Reference.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#alarm) | Alarm |
| TM Forum Open API TMF642 / ITU-T X.733 | Alarm |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Alarm | concerns | [Network Resource](../network-resource/network-resource.md) | M:1 | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| Alarm | may indicate | [Service Impact](service-impact.md) | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |

## Lifecycle

- **Raised → Acknowledged**: an operator takes ownership.
- **Raised or Acknowledged → Cleared**: the network reports the condition gone, or an operator clears it with a reason. Terminal; a recurrence is a new alarm, or increments the count of the same alarm while it is open.
- Correlation is independent of status: an alarm is marked as root cause or as a symptom of another alarm.

## Operations

- raise
- acknowledge
- correlate
- clear

## Integrity rules

1. A repeated raise for the same resource, probable cause, and specific problem while an alarm is open increments that alarm's count instead of creating a new one.
2. Alarms raised on resources under an approved planned-work window are marked as expected and do not open Trouble Tickets or customer notifications.
3. An alarm is a technical signal, not a case: a Trouble Ticket may exist without an alarm, and one ticket may refer to many alarms.
