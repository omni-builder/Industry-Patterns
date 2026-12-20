---
type: entity
title: "Inspection Result"
---

# Inspection Result

Subject: [Quality and Inspection](../README.md). ABE: [Quality Plan](README.md).

## Definition and detail

A measured or classified result for one [Inspection Characteristic](inspection-characteristic.md), judged against its limits. A defect or condition to be resolved is an [Inspection Finding](inspection-finding.md), not a result.

Logical attributes: Result Identifier; Inspection; Characteristic; Sample Unit or Serial; Value; Unit; Attribute Result (pass, fail, defect count); Lower Limit; Upper Limit; Conformance; Gauge Used; Recorded By; Recorded At; Superseded By.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#inspection-result) | Inspection Result |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Inspection](inspection.md) | contains | Inspection Result | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| Inspection Result | measures | [Inspection Characteristic](inspection-characteristic.md) | M:1 | [manufacturing](../../../../industry-patterns/manufacturing.md) |

## Operations

- record
- supersede

## Integrity rules

1. Conformance is derived from the value and the characteristic's limits in the plan version of the inspection; it is not entered by hand.
2. The limits recorded on the result are those of the plan version in force when the inspection was created, and do not change if the plan is later revised.
3. A recorded result is not edited. A correction is a superseding result with the reason and who made it; both remain.
