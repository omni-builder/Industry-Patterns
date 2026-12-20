---
type: entity
title: "Service Order"
---

# Service Order

Subject: [Service Provisioning and Networks](../README.md). ABE: [Service Order](README.md).

Specializes: [Order](../../request/order/order.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

An operational order to create, modify, test, activate, suspend, migrate, or terminate Services, produced by decomposing a [Product Order](../../request/order/product-order.md) or raised by the network (for a migration or a fault repair).

Logical attributes: Service Order Identifier; Service Order Number; Order Type; Status; Product Order; Planned Start; Planned Completion; Actual Completion; Priority; Fallout Reason.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#service-order) | Service Order |
| TM Forum Open API TMF641 | Service Order |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Service Order | contains | [Service Order Item](service-order-item.md) | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| Service Order | contains | [Provisioning Task](../../work/work-effort/work-effort.md) | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| Service Order | releases | [Resource Order](resource-order.md) | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |

## Lifecycle

- **Acknowledged → In Progress**: the first item without unfinished predecessors starts.
- **In Progress → Held**: a dependency outside the order blocks it (customer appointment, partner order, permit, construction); **Held → In Progress** when it clears.
- **In Progress → Completed**: every item is completed. Terminal.
- **In Progress → Partial**: some items completed and the rest were cancelled by an accepted amendment. Terminal.
- **In Progress → Failed**: an item failed and cannot be repaired by fallout handling; completed items are rolled back. Terminal.
- **Acknowledged or In Progress → Cancelled**: the product order was cancelled before its point of no return; completed items are rolled back. Terminal.

## Operations

- acknowledge
- start
- hold
- resume
- complete
- fail
- cancel

## Integrity rules

1. Every Service Order traces to the Product Order Items it implements, or to the network change or repair that raised it; a service order with neither is refused.
2. An item does not start until every item it depends on is completed (for example access before broadband profile, number port confirmed before voice activation).
3. The order is Completed only when every item is Completed; it then reports completion to the Product Order Items it implements, which drives their completion.
4. Cancelling a Service Order after items completed rolls those items back (resources released, configurations restored) before the order is Cancelled.
5. An item in fallout (automatic step failed) is held for manual repair with the failure reason; it is retried or failed explicitly, never silently skipped.
