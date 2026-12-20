---
type: entity
title: "Inspection Characteristic"
---

# Inspection Characteristic

Subject: [Quality and Inspection](../README.md). ABE: [Quality Plan](README.md).

Also known as: Checklist Item (Equipment Service).

## Definition and detail

One feature that a [Quality Plan](quality-plan.md) says must be checked, and how: a dimension, a property, a function test, or a visual or checklist item, with its acceptance limits, its method, how many units to check, and how serious a failure is. Each [Inspection Result](inspection-result.md) records the value found for one characteristic.

Logical attributes: Characteristic Identifier; Quality Plan; Sequence; Name; Characteristic Type (variable, measured against limits; attribute, pass or fail or a count of defects); Nominal; Lower Specification Limit; Upper Specification Limit; Unit; Inspection Method; Gauge or Test Equipment Type; Classification (critical, major, minor); Sampling Procedure or Sample Size; Acceptance Number; Defect Codes; Mandatory Indicator; Specification Reference.

### In industries

- **Inspection Characteristic** (Manufacturing): A drawing dimension, material property, or functional test on a part or at an operation, derived from the Product Specification.
- **Checklist Item** (Equipment Service): One question of a maintenance or statutory inspection checklist (brake wear within limit, safety devices functional, leak check passed), answered by the technician on the visit.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#inspection-characteristic) | Inspection Characteristic |
| [industry-patterns/equipment-service.md](../../../../industry-patterns/equipment-service.md#checklist-item-standard) | Checklist Item (Standard) |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Quality Plan](quality-plan.md) | defines | Inspection Characteristic | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| [Inspection Result](inspection-result.md) | measures | Inspection Characteristic | M:1 | [manufacturing](../../../../industry-patterns/manufacturing.md) |

## Integrity rules

1. A variable characteristic has a unit and at least one specification limit; an attribute characteristic has its defect codes or pass criterion and an acceptance number.
2. Limits may be tighter than the Product Specification's tolerance but never wider.
3. A critical characteristic is checked on every unit, or under a sampling plan with an acceptance number of zero; any failure of it rejects the inspection and raises a Nonconformance.
4. A result for a characteristic that names a gauge type is valid only if the gauge used was within its calibration date on the inspection date.
