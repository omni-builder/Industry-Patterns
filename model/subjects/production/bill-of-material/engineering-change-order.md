---
type: entity
title: "Engineering Change Order"
---

# Engineering Change Order

Subject: [Production](../README.md). ABE: [Bill of Material](README.md).

## Definition and detail

A released instruction (an engineering change order or notice, ECO or ECN) that implements one or more approved [Engineering Changes](engineering-change.md): it lists the affected items with their old and new revisions, says when each change takes effect, and decides what happens to existing stock, work in process, and open orders of the old revision.

Logical attributes: Change Order Identifier; Change Order Number; Implemented Changes; Change Class; Status; Affected Items (item, from revision, to revision, change description, interchangeable indicator); Effectivity Type (date, serial number, lot, order, use-up); Effective Date or Serial or Lot; Stock Disposition (use as is, use up then switch, rework, scrap, return to supplier); Work-in-Process Disposition; Open Order Disposition; Field Unit Action (none, at next service, recall); Approvals; Released Date; Implemented Date.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#engineering-change-order) | Engineering Change Order |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Engineering Change](engineering-change.md) | is implemented by | Engineering Change Order | M:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| Engineering Change Order | changes | [Part](part.md) | M:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| Engineering Change Order | changes | [Bill of Material](bill-of-material.md) | M:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| Engineering Change Order | changes | [Routing](../routing/routing.md) | M:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| Engineering Change Order | changes | [Product Specification](product-specification.md) | M:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |

## Lifecycle

- **Draft → In Approval**: the change analyst has listed every affected item with its effectivity and dispositions and submits the order.
- **In Approval → Released**: every required approver has approved. New revisions and BOM and routing versions are created with the stated effectivity.
- **Released → Implemented**: every affected item has reached its effectivity and every stock, work-in-process, and open-order disposition has been carried out.
- **Implemented → Closed**: the implementing engineer confirms the change is complete; the Engineering Changes it implements close. Terminal.
- **Draft or In Approval → Cancelled**: with a reason; the Engineering Changes return to Approved. Terminal.

## Operations

- create
- add-affected-item
- submit
- approve
- release
- implement
- close
- cancel

## Integrity rules

1. Submission is refused unless every affected item has a to-revision, an effectivity, and a stock, work-in-process, and open-order disposition, and the order implements at least one approved [Engineering Change](engineering-change.md).
2. Release creates new revisions and versions and supersedes the old ones at the effectivity; the old definitions are never overwritten.
3. A change that makes the new revision non-interchangeable with the old one (form, fit, or function differs) requires a new part number, not a new revision; such an affected item is refused as a revision change.
4. Under use-up effectivity the effective date is the date on which projected on-hand plus on-order stock of the old revision reaches zero; the planner confirms that date before the change takes effect, and planning stops creating supply for the old revision.
5. A Manufacturing Order released before the effectivity keeps its exploded BOM and routing. When the work-in-process disposition is rework or scrap, the affected open orders receive rework operations or scrap records; when it is use as is, the order continues unchanged.
6. An item cannot be an affected item on two released orders whose effectivities overlap; the second is refused until the first is implemented or the effectivities are sequenced.
7. A field unit action of recall creates the field campaign for the serial numbers built with the old revision, found through [Product Genealogy](../production-run/product-genealogy.md).
