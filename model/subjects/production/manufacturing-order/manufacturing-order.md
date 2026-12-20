---
type: entity
title: "Manufacturing Order"
---

# Manufacturing Order

Subject: [Production](../README.md). ABE: [Manufacturing Order](README.md).

Specializes: [Work Order](../../work/work-effort/work-order.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

An authorized order to produce a defined quantity of a Part Revision or Product Version at a plant by a due date. At release it fixes the BOM and routing versions it will follow, by copying them into its [Material Requirements](material-requirement.md) and [Work Order Operations](work-order-operation.md), and it collects the material, labor, and machine cost of the work until it is closed.

Logical attributes: Order Identifier; Order Number; Order Type (standard, rework, prototype, repetitive or rate-based); Order Status; Hold Status and Reason; Part Revision or Product Version; BOM Version; Routing Version; Ordered Quantity; Completed Quantity; Scrapped Quantity; Unit; Plant; Planned Start; Planned End; Due Date; Priority; Source (planned order, sales order line for make-to-order, manual); Over-Completion Tolerance; Cost Status.

Planned demand (a [Manufacturing Requirement](../../scheduling/demand/demand.md)), the [Planned Order](../planned-order/planned-order.md) that proposes supply, the Manufacturing Order, its [Production Runs](../production-run/production-run.md), and the actual [Production Output](../production-run/production-output.md) are separate stages of commitment and execution; do not merge them into one record with a status.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#manufacturing-order) | Manufacturing Order |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Manufacturing Requirement](../../scheduling/demand/demand.md) | produces | Manufacturing Order | M:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| [Planned Order](../planned-order/planned-order.md) | is converted to | Manufacturing Order | 1:0..1 | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| [Supply Pegging](../planned-order/supply-pegging.md) | pegs supply | Manufacturing Order | M:1 | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| Manufacturing Order | contains | [Work Order Operation](work-order-operation.md) | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| Manufacturing Order | contains | [Material Requirement](material-requirement.md) | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| Manufacturing Order | has | [Production Run](../production-run/production-run.md) | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| Manufacturing Order | settles | [Production Variance](../standard-cost/production-variance.md) | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |

## Lifecycle

Hold is a separate condition with its own reason (quality hold, material shortage, engineering hold, customer hold), not a step in the chain below.

- **Firm Planned → Released**: the supervisor or planner releases the order; BOM and routing are exploded, material is reserved, and shop paperwork may be issued.
- **Released → In Process**: the first material issue or operation start is recorded.
- **In Process → Completed**: the last reporting operation is confirmed and the good quantity is received, or the order is declared complete short.
- **Completed → Closed**: unissued backflush quantities, labor, and receipts are settled; the work-in-process balance is cleared to [Production Variance](../standard-cost/production-variance.md). Terminal.
- **Firm Planned or Released → Cancelled**: only while nothing has been issued or reported. Terminal.

## Operations

- create
- release
- hold
- remove-hold
- complete
- close
- cancel

## Integrity rules

1. Release is refused unless the Part Revision is released, a BOM and routing version are effective at the planned start, quantity is greater than zero, a due date is set, and the material availability check passes; a planner may release with shortages only by recording the shortage release and who approved it.
2. At release the effective BOM and routing are copied into Material Requirements and Work Order Operations. Later changes to the BOM or routing do not alter a released order except through an Engineering Change Order's work-in-process disposition.
3. An order with any material issued or any operation reported cannot be cancelled; it is completed short, and its remaining work in process is returned, scrapped, or transferred.
4. Completed quantity may exceed ordered quantity only within the order's over-completion tolerance (default 5 percent); a larger receipt requires the production supervisor's approval.
5. While an order is on hold no material may be issued to it, no operation may start, and no output may be received.
6. An order cannot close while it has unposted labor or machine time, unprocessed backflush quantities, or open Inspections on its output. At close the work-in-process balance (issues plus labor plus machine plus overhead, less the standard cost of receipts and recorded scrap) is settled to variance and becomes zero.
7. A make-to-order Manufacturing Order is hard-pegged to its sales order line through [Supply Pegging](../planned-order/supply-pegging.md); its output may be used for another demand only by a re-pegging decision by the planner.
