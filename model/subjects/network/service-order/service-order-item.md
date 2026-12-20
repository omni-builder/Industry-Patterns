---
type: entity
title: "Service Order Item"
---

# Service Order Item

Subject: [Service Provisioning and Networks](../README.md). ABE: [Service Order](README.md).

Specializes: [Order Line](../../request/order/order-line.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

An action (add, modify, delete) concerning a Service Specification or an existing Service Instance, within a Service Order.

Logical attributes: Service Order Item Identifier; Action; Status; Service Specification; Service Instance; Requested Configuration; Depends On; Sequence; Point of No Return Reached; Fallout Reason.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#service-order-item) | Service Order Item |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Product Order Item](../../request/order/product-order-item.md) | decomposes into | Service Order Item | M:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| [Service Order](service-order.md) | contains | Service Order Item | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| Service Order Item | creates or changes | [Service Instance](../service-instance/service-instance.md) | M:1 | [telecommunications](../../../../industry-patterns/telecommunications.md) |

## Lifecycle

- **Pending → Designed**: the service design and characteristics are set.
- **Designed → Resources Assigned**: resources and identifiers are reserved and assigned.
- **Resources Assigned → Provisioning → Testing → Completed**: network configuration is applied, tests pass, and the Service Instance changes. Completed is terminal.
- **Provisioning or Testing → Fallout**: an automatic step failed; **Fallout → Provisioning** after repair, or **Fallout → Failed** (terminal).
- **Pending, Designed, or Resources Assigned → Cancelled**: the order is amended or cancelled before provisioning starts. Terminal.

## Operations

- design
- assign-resources
- provision
- test
- complete
- report-fallout
- retry
- fail
- cancel

## Integrity rules

1. An add item targets a Service Specification and creates a new Service Instance; a modify or delete item targets an existing Service Instance that is not Terminated. An item breaking this is refused at decomposition.
2. Once an item starts Provisioning it has passed its point of no return: it can no longer be cancelled, only completed or reversed by a new compensating item.
3. A delete item for a service whose resources are shared releases only the assignments of that service.
4. An item records the configuration it was asked to apply and the configuration actually applied; the Service Instance's history uses the actual one.
