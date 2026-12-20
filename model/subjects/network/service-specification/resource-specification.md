---
type: entity
title: "Resource Specification"
---

# Resource Specification

Subject: [Service Provisioning and Networks](../README.md). ABE: [Service Specification](README.md).

## Definition and detail

A reusable definition of a physical, logical, virtual, software, identifier, or capacity resource.

Logical attributes: Resource Specification Identifier; Name; Resource Type; Version; Status; Capacity Type; Capacity; Oversubscription Ratio; Compatibility Rule; Effective From; Effective Through.

Rule: commercial Product, Product Offering, technical Service Specification, and Resource Specification are separate layers connected by governed mappings.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#resource-specification) | Resource Specification |
| TM Forum SID | ResourceSpecification |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Service Specification](service-specification.md) | requires | Resource Specification | M:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |

## Integrity rules

1. Capacity and oversubscription ratio stated here bound every assignment on resources built to this version.
