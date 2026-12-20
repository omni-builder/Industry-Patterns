---
type: entity
title: "Serviceability Rule"
---

# Serviceability Rule

Subject: [Service Provisioning and Networks](../README.md). ABE: [Service Qualification](README.md).

## Definition and detail

A governed rule determining commercial or technical availability of a service: which technology, speed, or offering is available in which geography, at which distance or signal level, under which conditions.

Logical attributes: Rule Identifier; Rule Type; Version; Geography; Technology; Eligibility Condition; Result; Effective From; Effective Through.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#serviceability-rule) | Serviceability Rule |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Service Qualification](service-qualification.md) | applies | Serviceability Rule | M:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |

## Integrity rules

1. Commercial eligibility, geographic coverage, technical feasibility, available capacity, and committed delivery date are independent decisions; one rule decides one of them.
2. A rule change is a new version with its own effective dates; qualifications already done keep the version they used.
