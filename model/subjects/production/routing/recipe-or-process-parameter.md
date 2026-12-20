---
type: entity
title: "Recipe or Process Parameter"
---

# Recipe or Process Parameter

Subject: [Production](../README.md). ABE: [Routing](README.md).

## Definition and detail

A governed target or limit for material, equipment, environment, or process behavior in an operation, such as a temperature, pressure, cure time, torque, or mixing ratio. In process manufacturing a set of them, with the formula of ingredients, makes up the recipe.

Logical attributes: Parameter Identifier; Operation Definition; Parameter Name; Value Type; Target; Lower Limit; Upper Limit; Unit; Collection Method (manual, machine, laboratory); Collection Frequency; Critical Indicator; Effective From; Effective Through.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#recipe-or-process-parameter) | Recipe or Process Parameter |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Operation Definition](operation-definition.md) | specifies | Recipe or Process Parameter | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |

## Integrity rules

1. A parameter with limits has a lower limit not greater than its target and an upper limit not less than its target.
2. A measurement of a critical parameter outside its limits puts the affected output on hold and requires a [Nonconformance](../../quality/quality-plan/nonconformance.md); a non-critical one outside limits is recorded and reviewed by the supervisor.
3. Parameters change only with a new routing or recipe version; the version in force when the execution started governs the execution.
