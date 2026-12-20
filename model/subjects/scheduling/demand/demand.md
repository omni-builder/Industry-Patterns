---
type: entity
title: "Demand"
---

# Demand

Subject: [Scheduling and Reservations](../README.md). ABE: [Demand](README.md).

Also known as: Manufacturing Requirement (Manufacturing).

## Definition and detail

A need for work, service, capacity, or goods by a required time, which planning or scheduling must satisfy.

Logical attributes: Demand Identifier; Demand Type; Subject; Requested For; Quantity; Priority; Duration; Earliest Start; Latest Finish; Location Requirement; Requirement Set; Source; Status.

Demand for a service may originate from:

- an on-demand Service Request;
- a Recurring Service Plan;
- a Maintenance Plan;
- an Inspection Plan;
- a condition or event;
- manual scheduling.

The scheduler should not depend on how the Demand was created.

### In industries

- **Manufacturing Requirement** (Manufacturing): A demand for a quantity of Product by a required date and destination. Attributes: Requirement Identifier; Requirement Type; Product Version; Quantity; Unit; Required Date; Destination; Priority; Source.

## Source terminology

| Source | Term |
|---|---|
| [modeling-patterns/service-scheduling.md](../../../../modeling-patterns/service-scheduling.md#demand) | Demand |
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#manufacturing-requirement) | Manufacturing Requirement |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Manufacturing Requirement | produces | [Manufacturing Order](../../production/manufacturing-order/manufacturing-order.md) | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| [Supply Pegging](../../production/planned-order/supply-pegging.md) | pegs demand | Manufacturing Requirement | M:1 | [manufacturing](../../../../industry-patterns/manufacturing.md) |

## Lifecycle

- **Open → Scheduled**: Assignments or Reservations covering every hard Requirement are confirmed.
- **Scheduled → Open**: a confirmed resource is lost (cancelled, substituted without a replacement, out of service).
- **Scheduled → Fulfilled**: the service events or deliveries that satisfy it are recorded; terminal.
- **Open or Scheduled → Cancelled**: the source cancels the need; its reservations are released; terminal.

## Operations

- capture
- prioritize
- schedule
- reschedule
- fulfill
- cancel

## Integrity rules

1. Earliest Start cannot be later than Latest Finish, and a Duration longer than that window is refused.
2. A Demand keeps a reference to its source (the request, plan, order, or event that created it); scheduling results are traceable to it.
3. Cancelling a Demand releases every reservation held for it.
