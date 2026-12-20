---
type: entity
title: "Service Specification"
---

# Service Specification

Subject: [Service Provisioning and Networks](../README.md). ABE: [Service Specification](README.md).

## Definition and detail

A reusable definition of the technical and operational behavior of a Service: its characteristics and allowed values, the resource specifications it needs, and the services it depends on.

Logical attributes: Service Specification Identifier; Name; Service Type; Customer-Facing or Resource-Facing; Version; Lifecycle Status; Characteristic Definitions; Performance Profile; Effective From; Effective Through.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#service-specification) | Service Specification |
| TM Forum SID | ServiceSpecification (CustomerFacingServiceSpec, ResourceFacingServiceSpec) |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Product Component](../../product/product/product-component.md) | maps to | Service Specification | M:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| Service Specification | requires | [Resource Specification](resource-specification.md) | M:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| [Service Instance](../service-instance/service-instance.md) | instantiates | Service Specification | M:1 | [telecommunications](../../../../industry-patterns/telecommunications.md) |

## Lifecycle

- **In Design → In Test → Active**: the version is approved for new orders.
- **Active → Withdrawn**: no new instances; existing instances continue and can be modified or terminated.
- **Withdrawn → Retired**: no instances remain. Terminal.

## Operations

- approve
- activate
- withdraw
- retire

## Integrity rules

1. Only an Active version can be used for new add items; modify items may keep an instance on its current version even after it is withdrawn.
2. A version is not retired while any Service Instance still refers to it.
