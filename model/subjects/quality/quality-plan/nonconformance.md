---
type: entity
title: "Nonconformance"
---

# Nonconformance

Subject: [Quality and Inspection](../README.md). ABE: [Quality Plan](README.md).

## Definition and detail

Evidence that material, output, process, or equipment failed a requirement.

Logical attributes: Nonconformance Identifier; Type; Status; Detected At; Source; Requirement; Severity; Quantity; Containment; Disposition.

The Disposition is the decision on what to do with the nonconforming item (use as is, rework, repair, scrap, return to supplier); carrying it out is recorded separately, for example as [Scrap and Rework](../../production/production-run/scrap-and-rework.md). Inspection, the conformance decision, the Nonconformance, its disposition, and the [Corrective Action](corrective-action.md) each have their own lifecycle; do not merge them into one record.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#nonconformance) | Nonconformance |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Nonconformance | concerns | Material, Output, Process, or Asset (review) | M:1 | [manufacturing](../../../../industry-patterns/manufacturing.md) |
