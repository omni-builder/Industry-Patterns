---
type: entity
title: "Inspection Finding"
---

# Inspection Finding

Subject: [Quality and Inspection](../README.md). ABE: [Quality Plan](README.md).

## Definition and detail

A condition, defect, nonconformance, or observation found during an [Inspection](inspection.md), with its severity, the action it requires, and who must resolve it by when. A finding is a discrete problem to be resolved; an [Inspection Result](inspection-result.md) is the measured or classified value of one inspection characteristic. A finding may be raised from a failed result, or from what the inspector observed without a measurement.

Logical attributes: Finding Identifier; Finding Type; Severity; Description; Status; Required Action; Responsible Party; Due Date; Resolution Evidence.

### In industries

- **Inspection Finding** (Crane Rental): A defect or condition found on Equipment, a Component, a configuration, a setup, or the work area during inspection; an open finding of blocking severity prevents release for service.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/crane-rental-orchestration.md](../../../../industry-patterns/crane-rental-orchestration.md#inspection-finding) | Inspection Finding |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Inspection](inspection.md) | contains | Inspection Finding | 1:M | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
