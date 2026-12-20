---
type: entity
title: "Measure"
---

# Measure

Subject: [Measurement and Usage](../README.md). ABE: [Measure](README.md).

Also known as: Outcome Measure Definition (Physical Therapy).

## Definition and detail

A defined quantity used to evaluate activity, performance, condition, or outcome.

Logical attributes: Measure Identifier; Measure Name; Measure Type; Unit of Measure; Definition; Calculation Rule reference.

### In industries

- **Outcome Measure Definition** (Physical Therapy): A governed definition of a standardized or clinic-defined instrument. Attributes: Measure Definition Identifier; Measure Name; Version; Domain; Scoring Method; Minimum Value; Maximum Value; Interpretation Guidance; License Reference.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/cross-industry.md](../../../../industry-patterns/cross-industry.md#measure) | Measure |
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#outcome-measure-definition) | Outcome Measure Definition |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Measurement](measurement.md) | measures | Measure | M:1 | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| [Outcome Measure Result](../../care/observation/observation.md) | applies | Outcome Measure Definition | M:1 | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
