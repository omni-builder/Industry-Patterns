---
type: entity
title: "Resource-Facing Service"
---

# Resource-Facing Service

Subject: [Service Provisioning and Networks](../README.md). ABE: [Service Instance](README.md).

Specializes: [Service Instance](service-instance.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

A Service Instance that implements one or more [Customer-Facing Services](customer-facing-service.md) on network resources and is not seen or ordered by the customer: an access line service, a VLAN, a bearer or quality-of-service profile, a subscriber registration in the core network.

Logical attributes: Service Identifier; Service Status; Specification Version; Network Domain; Technology; Start Date; End Date.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#resource-facing-service) | Resource-Facing Service |
| TM Forum SID | ResourceFacingService |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Customer-Facing Service](customer-facing-service.md) | is implemented by | Resource-Facing Service | M:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |

## Integrity rules

1. A Resource-Facing Service is never priced, offered, or billed on its own; any charge traces to the Product Instance of a Customer-Facing Service it implements.
2. A Resource-Facing Service shared by several Customer-Facing Services (one access line carrying voice and broadband) stays active while any of them is active.
3. A Resource-Facing Service uses network resources only through [Service-Resource Assignments](service-resource-assignment.md).
