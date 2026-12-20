---
type: entity
title: "Resource"
---

# Resource

Subject: [Resources and Assets](../README.md). ABE: [Resource](README.md).

Also known as: Therapy Resource (Physical Therapy).

## Definition and detail

Something whose constrained capacity may be allocated to satisfy Demand.

Resource types may include:

- Person;
- Team;
- Room;
- Location;
- Vehicle;
- Equipment;
- Facility;
- other capacity-bearing resources.

### In industries

- **Therapy Resource** (Physical Therapy): a treatment room, treatment table, gym area or modality equipment (traction unit, ultrasound, electrical stimulation, aquatic pool) whose capacity limits how many patients can be treated at once; an Appointment that needs one reserves it alongside the Provider, and equipment out for calibration or repair is unavailable for booking. Attributes: Resource Identifier; Resource Type; Clinic Location; Capacity (patients at once); Required Qualification; Availability Calendar; Status.

## Source terminology

| Source | Term |
|---|---|
| [modeling-patterns/service-scheduling.md](../../../../modeling-patterns/service-scheduling.md#resource) | Resource |
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#therapy-resource) | Therapy Resource |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Resource | has | [Availability](availability.md) | 1:M | [service-scheduling](../../../../modeling-patterns/service-scheduling.md) |
| [Reservation](../../scheduling/reservation/reservation.md) | allocates | Resource | M:1 | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
