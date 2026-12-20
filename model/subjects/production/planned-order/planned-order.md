---
type: entity
title: "Planned Order"
---

# Planned Order

Subject: [Production](../README.md). ABE: [Planned Order](README.md).

## Definition and detail

A supply proposal made by material requirements planning: make, buy, or transfer a quantity of a part at a plant, starting on one date to be available on another, to cover a net requirement. It commits nothing. A planner firms it to protect it from the next planning run, then converts it into a [Manufacturing Order](../manufacturing-order/manufacturing-order.md), a purchase requisition, or a transfer.

Planning nets each part level by level: gross requirements (independent demand from the [Master Production Schedule](master-production-schedule.md) and customer orders, dependent demand from the BOM explosion of parent supply) less on-hand stock in available status, less scheduled receipts (open orders), plus safety stock, gives the net requirement; the part's [Planning Parameters](planning-parameters.md) turn it into planned orders.

Logical attributes: Planned Order Number; Part; Plant; Procurement Type (make, buy, transfer, subcontract); Quantity; Unit; Planned Start (release date); Due Date; Firm Indicator; BOM and Routing Versions Exploded; Planning Run; Exception Messages (expedite, defer, cancel, release overdue); Planner; Status.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#planned-order) | Planned Order |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Planned Order | is converted to | [Manufacturing Order](../manufacturing-order/manufacturing-order.md) | 1:0..1 | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| [Supply Pegging](supply-pegging.md) | pegs supply | Planned Order | M:1 | [manufacturing](../../../../industry-patterns/manufacturing.md) |

## Lifecycle

- **Proposed**: created by a planning run; the next run deletes and recreates it.
- **Proposed → Firmed**: the planner fixes quantity and dates; planning nets it but no longer changes it.
- **Proposed or Firmed → Converted**: the planner converts it to a Manufacturing Order, purchase requisition, or transfer. Terminal.
- **Firmed → Deleted**: the planner removes it. Terminal.

## Operations

- firm
- reschedule
- convert
- delete

## Integrity rules

1. Quantity follows the part's lot-sizing rule (lot-for-lot, fixed order quantity, period order quantity, minimum and maximum), rounded up to the order multiple.
2. Planned start equals due date less the lead time from the Planning Parameters (fixed lead time plus variable lead time times quantity, plus safety lead time), counted in working days of the plant calendar.
3. Inside the part's planning time fence, planning does not create, move, or delete orders by itself; it creates exception messages for the planner instead.
4. A firmed planned order is never changed by a planning run; if it is no longer needed, planning issues a cancel message.
5. Conversion to a Manufacturing Order is refused unless a released BOM and routing are effective on the planned start; the new order inherits the planned order's pegging.
6. A planned order whose planned start is in the past is shown as release-overdue and is not silently moved forward.
