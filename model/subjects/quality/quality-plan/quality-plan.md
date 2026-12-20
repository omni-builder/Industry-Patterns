---
type: entity
title: "Quality Plan"
---

# Quality Plan

Subject: [Quality and Inspection](../README.md). ABE: [Quality Plan](README.md).

Also known as: Inspection Checklist (Equipment Service).

## Definition and detail

A versioned definition of what must be inspected, when, and how: the [Inspection Characteristics](inspection-characteristic.md) with their limits and methods, the sampling rule, and the acceptance rule, for an item, an operation, a supplier receipt, or a kind of inspection.

Logical attributes: Quality Plan Identifier; Version; Status; Applies To (part or product revision, operation, supplier and part, equipment model and service type); Inspection Type (receiving, first article, in-process, final, periodic, statutory); Sampling Rule; Switching Rule; Skip-Lot Rule; Effective From; Effective Through; Approved By.

Sampling rules commonly follow a published acceptance sampling standard (ISO 2859-1 or ANSI/ASQ Z1.4): the lot size and inspection level give the sample size, the acceptable quality limit gives the acceptance number, and switching rules move between normal, tightened, and reduced inspection on the supplier's recent results.

### In industries

- **Quality Plan** (Manufacturing): The inspection plan for receiving, in-process, and final inspection of parts and products.
- **Inspection Checklist** (Equipment Service): The versioned checklist for a service type on an equipment model or category (a 500-hour service, an annual statutory inspection), whose items the technician must answer before the work can be completed. Attributes: Checklist Identifier; Version; Service Type; Equipment Model or Category; Checklist Items; Regulatory Reference; Effective From; Status.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#quality-plan) | Quality Plan |
| [industry-patterns/equipment-service.md](../../../../industry-patterns/equipment-service.md#inspection-checklist-standard) | Inspection Checklist (Standard) |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Quality Plan | defines | [Inspection Characteristic](inspection-characteristic.md) | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |

## Lifecycle

- **Draft → Released**: quality engineering approves the plan; inspections created from its Effective From date use it.
- **Released → Superseded**: a new version takes effect; inspections already created keep their version. Terminal.

## Operations

- create
- release
- supersede

## Integrity rules

1. A plan cannot be released without at least one Inspection Characteristic, and every mandatory characteristic has a method.
2. An inspection uses the plan version effective when the inspection is created (on receipt, at the operation, or at the visit), and keeps it.
3. Under a switching rule, a supplier and part on reduced or skip-lot inspection returns to normal inspection after one rejected lot, and moves to tightened inspection after two rejected lots out of five consecutive lots.
