---
type: entity
title: "Service Characteristic"
---

# Service Characteristic

Subject: [Service Provisioning and Networks](../README.md). ABE: [Service Instance](README.md).

## Definition and detail

An effective value configuring or describing a Service: a bandwidth, a profile, a feature flag, a static address, a quality class.

Logical attributes: Characteristic Identifier; Characteristic Name; Value; Unit; Effective From; Effective Through; Source; Configuration Status.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#service-characteristic) | Service Characteristic |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Service Instance](service-instance.md) | has | Service Characteristic | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |

## Integrity rules

1. A value must be one the Service Specification version allows for that characteristic (its value list, range, and unit).
2. At most one value of a single-valued characteristic is effective at any instant; a change closes the old value and opens the new one on the same date.
