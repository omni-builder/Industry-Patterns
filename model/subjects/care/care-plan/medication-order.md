---
type: entity
title: "Medication Order"
---

# Medication Order

Subject: [Health Care](../README.md). ABE: [Care Plan](README.md).

Specializes: [Order](../../request/order/order.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

An instruction or authorization to supply or administer medication.

Logical attributes: Medication Order Identifier; Medication Code; Order Status; Intent; Dose; Route; Frequency; Duration; Quantity; Repeats; Authored Date; Prescriber.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#medication-order) | Medication Order |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Medication Order | is for | [Patient](../patient/patient.md) | M:1 | [health-care](../../../../industry-patterns/health-care.md) |
| [Provider](../health-care-organization/provider.md) | prescribes | Medication Order | 1:M | [health-care](../../../../industry-patterns/health-care.md) |

## Lifecycle

- **Draft → Active**: the prescriber signs the order.
- **Active → On Hold** and back; **Active → Completed** when the course or the dispensed quantity and repeats are used; **Active → Stopped** or **Cancelled** by the prescriber with a reason. Completed, Stopped and Cancelled are terminal.

## Operations

- draft
- sign
- hold
- stop

## Integrity rules

1. An order cannot be signed without medication, dose, route, frequency and duration or quantity, by a prescriber whose scope includes prescribing it.
