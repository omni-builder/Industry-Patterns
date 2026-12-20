---
type: entity
title: "Requirement"
---

# Requirement

Subject: [Scheduling and Reservations](../README.md). ABE: [Demand](README.md).

Also known as: Resource Requirement (Crane Rental), Skill Requirement (Equipment Service), Resource Requirement (Manufacturing).

## Definition and detail

A condition that a [Demand](demand.md), or a definition of work, places on the resources that may serve it (a capability, quantity, qualification, location, or period), or on the complete Assignment.

A Requirement may be defined in advance for a type of work (the skills a service type needs, the resources an operation needs), or stated for one demand (a job's need for a crane of a given capacity on given dates). A stated requirement is often derived from a defined one; both are business data, not fixed application fields.

Logical attributes: Requirement Identifier; Requirement Type; Resource Type; Required Capability; Quantity; Period or Duration; Location; Priority; Substitution Rule.

### In industries

- **Resource Requirement** (Crane Rental): A required asset, component, person, service, or capacity for a Job Order. Attributes: Requirement Identifier; Resource Type; Required Capability; Quantity; Start Time; End Time; Location; Priority; Substitution Rule.
- **Skill Requirement** (Equipment Service): Configuration mapping (Service Type × Equipment Category → Skill set) defined in advance and used to derive the Skills a request requires.
- **Resource Requirement** (Manufacturing): A required capability, labor role, machine, tool, material, instruction, or condition for an Operation. Attributes: Requirement Identifier; Resource Type; Required Capability; Quantity; Duration; Qualification; Alternate Group.

## Source terminology

| Source | Term |
|---|---|
| [modeling-patterns/service-scheduling.md](../../../../modeling-patterns/service-scheduling.md#requirement) | Requirement |
| [industry-patterns/crane-rental-orchestration.md](../../../../industry-patterns/crane-rental-orchestration.md#resource-requirement) | Resource Requirement |
| [industry-patterns/equipment-service.md](../../../../industry-patterns/equipment-service.md#skill-requirement) | Skill Requirement |
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#resource-requirement) | Resource Requirement |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Job Order](../../work/work-effort/work-order.md) | has | Resource Requirement | 1:M | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| Resource Requirement | fulfilled by | [Reservation](../reservation/reservation.md) | 1:M | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| [Operation Definition](../../production/routing/operation-definition.md) | has | Resource Requirement | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| Skill Requirement | requires | [Skill](../../workforce/worker/skill.md) | 1:M | [equipment-service](../../../../industry-patterns/equipment-service.md) |
| [Service Type](../../product/product/service.md) | has | Skill Requirement | 1:M | [equipment-service](../../../../industry-patterns/equipment-service.md) |
| [Equipment Category](../../classification/classification/classification.md) | has | Skill Requirement | 1:M | [equipment-service](../../../../industry-patterns/equipment-service.md) |

## Operations

- define
- derive
- waive

## Integrity rules

1. Each Requirement is marked hard or soft. A hard requirement must be met by every Assignment or Reservation that serves the demand; a soft one only ranks candidates.
2. A stated requirement derived from a defined one keeps a reference to it, so a later change to the definition does not silently change demands already scheduled.
3. Waiving a hard requirement for one demand records who waived it, why, and under which authority.
