---
type: entity
title: "Service Impact"
---

# Service Impact

Subject: [Service Provisioning and Networks](../README.md). ABE: [Outage](README.md).

## Definition and detail

An assessment of which Services, Customers, locations, or obligations are affected by an Event or Resource condition.

Logical attributes: Impact Identifier; Event; Customer-Facing Service; Impact Type; Severity; Start Time; End Time; Customer Impact; SLA Impact; Credit Due.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#service-impact) | Service Impact |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Outage](outage.md) | causes | Service Impact | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| [Alarm](alarm.md) | may indicate | Service Impact | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |

## Integrity rules

1. An impact names the affected [Customer-Facing Services](../service-instance/customer-facing-service.md), found through their service-resource assignments at the time of the event, not today's assignments.
2. Where an SLA applies, the impact's duration is measured against it and any credit due is calculated from the SLA terms, not set by hand.
