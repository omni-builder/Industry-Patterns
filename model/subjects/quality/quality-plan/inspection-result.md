---
type: entity
title: "Inspection Result"
---

# Inspection Result

Subject: [Quality and Inspection](../README.md). ABE: [Quality Plan](README.md).

## Definition and detail

A measured or classified result for one inspection characteristic, judged against its limits. A defect or condition to be resolved is an [Inspection Finding](inspection-finding.md), not a result.

Logical attributes: Result Identifier; Characteristic; Value; Unit; Lower Limit; Upper Limit; Conformance; Method; Evidence.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#inspection-result) | Inspection Result |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Inspection](inspection.md) | contains | Inspection Result | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
