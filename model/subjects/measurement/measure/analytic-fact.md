---
type: entity
title: "Analytic Fact"
---

# Analytic Fact

Subject: [Measurement and Usage](../README.md). ABE: [Measure](README.md).

## Definition and detail

A measurable business occurrence at an explicitly declared grain.

Logical attributes: Fact Identifier; Fact Type; Occurred Date; Quantity; Amount; Duration; Source Record reference.

Operational concepts remain authoritative; analytic facts and dimensions are derived projections of them.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/cross-industry.md](../../../../industry-patterns/cross-industry.md#analytic-fact) | Analytic Fact |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Analytic Fact | measures | [Measure](measure.md) | M:M | [cross-industry](../../../../industry-patterns/cross-industry.md) |

## Integrity rules

- Derived analytic facts must retain lineage to authoritative operational records.
