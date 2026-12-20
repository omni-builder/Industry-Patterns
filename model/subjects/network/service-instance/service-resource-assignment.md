---
type: entity
title: "Service-Resource Assignment"
---

# Service-Resource Assignment

Subject: [Service Provisioning and Networks](../README.md). ABE: [Service Instance](README.md).

## Definition and detail

An effective-dated allocation of a Resource, Circuit, Endpoint, Identifier, or capacity to a Service Instance.

Logical attributes: Assignment Identifier; Service; Resource; Assignment Type; Exclusive or Shared; Quantity; Unit; Effective From; Effective Through; Status; Source Order Item.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#service-resource-assignment) | Service-Resource Assignment |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Communication Identifier](../network-resource/communication-identifier.md) | is assigned through | Service-Resource Assignment | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |

## Lifecycle

- **Planned → Assigned**: the service order item that designed it completes provisioning.
- **Assigned → Released**: the service is terminated or moved off the resource; the effective-through date is set. Terminal; history is kept.
- **Planned → Cancelled**: the order item is cancelled before provisioning. Terminal.

## Operations

- plan
- assign
- release
- swap

## Integrity rules

1. An exclusive resource (a port, a telephone number, a SIM) has at most one Assigned exclusive assignment at any instant.
2. The quantities assigned on a shared resource never exceed its capacity times the oversubscription ratio its Resource Specification allows.
3. A swap (replacement SIM, port change, re-grooming) releases the old assignment and opens the new one with the same effective timestamp, so usage and faults always resolve to exactly one resource.
4. Released assignments are never deleted; they answer which service held a resource or identifier at a given time.
