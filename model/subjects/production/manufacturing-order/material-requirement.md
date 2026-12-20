---
type: entity
title: "Material Requirement"
---

# Material Requirement

Subject: [Production](../README.md). ABE: [Manufacturing Order](README.md).

Also known as: Parts Requirement (Equipment Service).

## Definition and detail

An order's need for a quantity of a part or material, by a date, to perform the order's work: what is needed, how much, from where, and how it will be issued. It is planned against the order and satisfied by reservations and issues of inventory.

Logical attributes: Material Requirement Identifier; Order; Part or Part Revision; Required Quantity; Reserved Quantity; Issued Quantity; Unit; Need Date; Supply Source (stock location, direct order, customer supplied); Issue Method (manual, backflush); Substitution Allowed; Status.

### In industries

- **Material Requirement** (Manufacturing): The order-specific copy of a [BOM Component](../../product/product/product-component.md) made when the [Manufacturing Order](manufacturing-order.md) is released, with the consuming operation and the issue method. Backflush issues it automatically from the line-side location when the consuming operation (backflush at operation) or the order (backflush at completion) reports quantity; manual issue records each issue with lot and quantity. Attributes: Material Requirement Identifier; Part Revision; Consuming Operation; Quantity Per; Component Scrap Factor; Required Quantity; Issued Quantity; Unit; Need Date; Source BOM Component; Issue Method; Backflush Location; Alternate Group; Substitute Used.
- **Parts Requirement** (Equipment Service): A part a [Service Work Order](../../work/work-effort/service-work-order.md) needs: planned from the maintenance task list or added by the technician on diagnosis, supplied from van stock, a branch warehouse, or a direct order, and consumed or returned when the visit closes. Attributes: Parts Requirement Identifier; Service Work Order; Part; Quantity; Supply Source; Expected Date; Supply Status (available, ordered, in transit, received); Returnable Core Indicator; Quantity Used; Quantity Returned.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#material-requirement) | Material Requirement |
| [industry-patterns/equipment-service.md](../../../../industry-patterns/equipment-service.md#parts-requirement-standard) | Parts Requirement (Standard) |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Manufacturing Order](manufacturing-order.md) | contains | Material Requirement | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| Material Requirement | receives | [Material Reservation](../../scheduling/reservation/reservation.md) | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| Material Requirement | is satisfied by | [Material Issue](../../resource/inventory-item/inventory-transaction.md) | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| [Service Work Order](../../work/work-effort/service-work-order.md) | has | Parts Requirement | 1:M | [equipment-service](../../../../industry-patterns/equipment-service.md) |
| Parts Requirement | is satisfied by | [Parts Used](../../resource/inventory-item/inventory-transaction.md) | 1:M | [equipment-service](../../../../industry-patterns/equipment-service.md) |

## Lifecycle

- **Open → Partially Issued**: the first issue or backflush is posted.
- **Partially Issued → Fully Issued**: issued quantity reaches required quantity.
- **Open, Partially Issued, or Fully Issued → Closed**: the order is completed or closed; unissued quantity is released, excess is returned. Terminal.
- **Open → Cancelled**: the requirement is removed before anything is issued. Terminal.

Reserved quantity is not a status: it is the sum of the requirement's open reservations.

## Operations

- reserve
- issue
- backflush
- substitute
- return-unused
- close

## Integrity rules

1. Backflushed quantity equals the good plus scrapped quantity reported on the consuming operation, times the quantity per, increased by the component scrap factor. A requirement issued manually is not also backflushed for the same quantity.
2. A lot- or serial-controlled component may be backflushed only where a stated rule picks the lot or serial (for example first-expiry-first-out from the line-side location) and the consumed lot or serial is recorded; otherwise it must be issued manually with the lot or serial.
3. Material may be issued only from inventory in available status. Stock in quality inspection, on hold, rejected, or past its expiry date is refused.
4. Issuing more than the required quantity beyond the over-issue tolerance (default 2 percent) requires a reason; the excess is reported as material usage variance at order close.
5. A substitute may be issued only if it is an approved alternate in the component's alternate group or is authorized by an approved deviation; the substitute part, quantity, and authorization are recorded on the issue.
6. Unused material is returned to stock with its lot or serial; a return cannot exceed the quantity issued to the requirement.
