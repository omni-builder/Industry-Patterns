---
type: entity
title: "Planned Activity"
---

# Planned Activity

Subject: [Health Care](../README.md). ABE: [Care Plan](README.md).

Also known as: Treatment Plan Item (Physical Therapy).

## Definition and detail

A proposed service, observation, education, intervention, or coordination activity in a Care Plan, with its intended timing and performer, from which orders, appointments and service deliveries are created.

Logical attributes: Activity Identifier; Activity Type; Activity Status; Service or Intervention Type; Scheduled Timing (frequency, duration, period); Performer Role; Goals supported; Instructions; Resulting Requests or Deliveries.

### In industries

- **Treatment Plan Item** (Physical Therapy): An intervention type in the plan of care (therapeutic exercise, manual therapy, gait training, neuromuscular re-education, modalities, patient education, home program), with its intended frequency and, where relevant, its dosage limits or precautions. Adding an intervention type is a significant change to a certified plan, and activities reserved to the physical therapist (evaluation, re-evaluation, progress report) cannot be assigned to an assistant.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#planned-activity) | Planned Activity |
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#treatment-plan-item) | Treatment Plan Item |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Care Plan](care-plan.md) | contains | Planned Activity | 1:0..M | [health-care](../../../../industry-patterns/health-care.md) |
| [Plan of Care](therapy-plan-of-care.md) | contains | Treatment Plan Item | 1:1..M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |

## Lifecycle

- **Not Started → Scheduled → In Progress → Completed**, following the requests and deliveries created from it.
- **Any → On Hold**, **Cancelled** or **Stopped** with a reason. Completed, Cancelled and Stopped are terminal.

## Operations

- plan
- schedule
- record-progress
- stop

## Integrity rules

1. A service delivered under a Care Plan references the planned activity it carries out ([service-delivery-must-trace-to-request-or-plan](../rules/service-delivery-must-trace-to-request-or-plan.md)).
2. An activity's performer role must be one permitted to deliver the activity type.
