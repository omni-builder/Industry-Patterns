---
type: entity
title: "Usage Record"
---

# Usage Record

Subject: [Measurement and Usage](../README.md). ABE: [Usage Record](README.md).

Also known as: Equipment Usage Record (Crane Rental), Meter Reading (Equipment Service), Machine Entry (Manufacturing), Product Usage (Manufacturing), Usage Event (Telecommunications), Mediation Record (Telecommunications).

## Definition and detail

A record of the measured use or consumption of a product, service, or asset: a quantity used over a period, or a meter reading at a point in time from which use over a period is derived. Usage records are the evidence for usage-based charging and maintenance.

Logical attributes: Usage Identifier; Usage Type; Used Item (Product, Service, or Asset); Period Start; Period End; Reading Time; Quantity; Unit; Source; Verification Status.

### In industries

- **Mediation Record** (Telecommunications): A Usage Event after mediation: validated, deduplicated on source and sequence number, normalized, with partial records of one long session aggregated, and guided to the service that held the identifier at the event start time. Records that fail are suspended with a reason and recycled after correction, never dropped; late records are rated with the rules effective at the event time. Attributes: Mediation Record Identifier; Source Events; Service; Identifier; Event Start; Duration or Volume; Unit; Mediation Status; Error Reason.
- **Equipment Usage Record** (Crane Rental): A measured period of a rented Asset's use or availability on a Job Order, from meter readings, separating operating from standby time for charging. Attributes: Usage Identifier; Asset; Job Order; Usage Type; Start Time; End Time; Meter Start; Meter End; Operating Hours; Standby Hours; Source; Verification Status. Hour-meter readings at on-rent and off-rent, and daily for long rentals, are the evidence for overtime on bare rentals; for operated rentals the operator's signed time ticket is the evidence and the meter confirms it.
- **Meter Reading** (Equipment Service): Operating hours, mileage, or cycles read from one [Equipment Meter](../../resource/equipment-model/equipment-meter.md) at a point in time, with source (technician, customer, telematics) and reader. The meter's rules decide whether a reading is accepted, held for review (lower than the last accepted reading, or implying more use than the meter's daily maximum), or rejected; only accepted readings drive usage-based maintenance.
- **Machine Entry** (Manufacturing): A Machine Asset's recorded runtime, setup, idle time, or cycle activity. Attributes: Machine Entry Identifier; Asset; Operation Execution; Start Time; End Time; Runtime; Cycle Count; Downtime; Source.
- **Product Usage** (Manufacturing): A measured or reported use, cycle, operating condition, consumption, or performance event. Attributes: Usage Identifier; Product Unit; Usage Type; Observed At; Value; Unit; Location; Source.
- **Usage Event** (Telecommunications): A raw or source-received record of service consumption or network activity, such as a call detail record (CDR). Attributes: Usage Event Identifier; Event Type; Source; Source Reference; Start Time; End Time; Quantity; Unit; Origin; Destination; Service Identifier; Received At.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#mediation-record) | Mediation Record |
| [industry-patterns/crane-rental-orchestration.md](../../../../industry-patterns/crane-rental-orchestration.md#equipment-usage-record) | Equipment Usage Record |
| [industry-patterns/equipment-service.md](../../../../industry-patterns/equipment-service.md#meter-reading-standard) | Meter Reading (Standard) |
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#machine-entry) | Machine Entry |
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#product-usage) | Product Usage |
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#usage-event) | Usage Event |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Crane Asset](../../resource/equipment-model/equipment.md) | produces | Equipment Usage Record | 1:M | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| [Service Instance](../../network/service-instance/service-instance.md) | produces | Usage Event | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| Usage Event | is mediated into | Mediation Record | M:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| [Operation Execution](../../production/production-run/operation-execution.md) | records | Machine Entry | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| [Serialized Unit](../../resource/inventory-item/serialized-unit.md) | records | Product Usage | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| [Equipment Meter](../../resource/equipment-model/equipment-meter.md) | records | Meter Reading | 1:M | [equipment-service](../../../../industry-patterns/equipment-service.md) |

## Operations

- record
- verify
- correct

## Integrity rules

1. Period End cannot precede Period Start, and a cumulative meter reading cannot be lower than the previous reading of the same meter unless a meter replacement or reset is recorded between them.
2. Usage is charged only from records whose verification status the charging rule accepts; an unverified record is held, not charged.
3. A correction is a new record that references and reverses the one it corrects; a record already used for a charge is never edited.
