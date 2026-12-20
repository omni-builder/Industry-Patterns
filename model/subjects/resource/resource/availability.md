---
type: entity
title: "Availability"
---

# Availability

Subject: [Resources and Assets](../README.md). ABE: [Resource](README.md).

Also known as: Asset Availability (Crane Rental), Technician Availability (Equipment Service), Availability (Travel).

## Definition and detail

The periods and capacity during which a Resource may be allocated.

Logical attributes: Availability Identifier; Resource; Availability Type (working time, absence, blocked); Effective From; Effective Through; Capacity; Unit; Reason; Source.

Declared availability (working calendars, shifts, absences, blocks) is recorded. Committed capacity is derived from the [Reservations](../../scheduling/reservation/reservation.md) and [Assignments](../../work/work-effort/assignment.md) that hold the resource; free capacity is declared less committed.

### In industries

- **Asset Availability** (Crane Rental): A derived or declared state indicating whether an Asset may be reserved or dispatched. Attributes: Availability Identifier; Asset; Availability Status; Effective From; Effective Through; Reason; Source; Restriction.
- **Technician Availability** (Equipment Service): Working periods, absences, on-call duty, and capacity during which a Technician can be assigned, in the technician's home territory or a territory they cover. Attributes: Technician; Availability Type (shift, on-call, absence, training); Effective From; Effective Through; Territory; Reason.
- **Availability** (Travel): A statement or calculation of capacity available for a Product, Service Instance, room type, vehicle class, or allotment. Attributes: Availability Identifier; Inventory Type; Available Quantity; Held Quantity; Sold Quantity; Availability Status; Checked At; Source.

## Source terminology

| Source | Term |
|---|---|
| [modeling-patterns/service-scheduling.md](../../../../modeling-patterns/service-scheduling.md#availability) | Availability |
| [industry-patterns/crane-rental-orchestration.md](../../../../industry-patterns/crane-rental-orchestration.md#asset-availability) | Asset Availability |
| [industry-patterns/equipment-service.md](../../../../industry-patterns/equipment-service.md#technician-availability-standard) | Technician Availability (Standard) |
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#availability) | Availability |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Availability | describes | [Service Instance](../../travel/scheduled-service/scheduled-service.md) | M:1 | [travel](../../../../industry-patterns/travel.md) |
| Availability | describes | [Service Instance](../../travel/scheduled-service/scheduled-service.md) | M:1 | [travel](../../../../industry-patterns/travel.md) |
| [Technician](../../workforce/worker/worker.md) | has | Technician Availability | 1:M | [equipment-service](../../../../industry-patterns/equipment-service.md) |

## Integrity rules

1. Committed and free capacity are derived; neither "reserved" nor "booked" is recorded as an availability status.
2. An absence or block that overlaps an existing Reservation or Assignment of the resource is accepted only together with a decision on the conflicting commitment (reassign, reschedule, or keep with an approved exception); the conflict is not left silent.
