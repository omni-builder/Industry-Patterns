---
type: entity
title: "Resource Order"
---

# Resource Order

Subject: [Service Provisioning and Networks](../README.md). ABE: [Service Order](README.md).

Specializes: [Order](../../request/order/order.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

An order to reserve, install, configure, move, recover, or retire Resources, raised by a Service Order or by network planning, and carried out by the network, field workforce, or a partner.

Logical attributes: Resource Order Identifier; Order Type; Status; Service Order; Planned Dates; Responsible Organization; Partner Order Reference; Appointment.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#resource-order) | Resource Order |
| TM Forum Open API TMF652 | Resource Order |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Service Order](service-order.md) | releases | Resource Order | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |

## Lifecycle

- **Issued → Scheduled**: work and any customer appointment or partner due date is set.
- **Scheduled → In Progress → Completed**: the work is done and the resource inventory is updated. Completed is terminal.
- **Scheduled or In Progress → Held**: access, materials, permit, or partner dependency is missing.
- **Issued or Scheduled → Cancelled**: the service order no longer needs it. Terminal.

## Operations

- issue
- schedule
- start
- complete
- cancel

## Integrity rules

1. Product Order expresses the Customer commitment; Service and Resource Orders implement it. Their structures and lifecycles are not collapsed.
2. A Resource Order is Completed only when the resource inventory records the installed, configured, or recovered resources it ordered.
3. Recovering customer-premises equipment after a disconnection is a Resource Order; if the equipment is not returned within the agreed period (default 30 days), the non-return charge in the agreement applies.
