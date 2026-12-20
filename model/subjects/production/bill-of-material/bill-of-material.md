---
type: entity
title: "Bill of Material"
---

# Bill of Material

Subject: [Production](../README.md). ABE: [Bill of Material](README.md).

## Definition and detail

A versioned product structure listing the components, and the quantity of each, needed to make one base quantity of a parent Part or Product Version, for a stated use and plant. Its lines are [BOM Components](../../product/product/product-component.md).

Logical attributes: BOM Identifier; Parent Part Revision or Product Version; BOM Usage (engineering, manufacturing, service, costing); Plant; Alternative Number; Version; Status; Base Quantity; Unit; Effective From; Effective Through; Change Reference.

The engineering BOM (as designed) and the manufacturing BOM (as built) are different usages of the same parent. The manufacturing BOM adds what the shop needs and the design does not show: packaging, consumables, line-side phantoms that group components for kitting, and a regrouping of subassemblies to match the routing. A **phantom** component is a subassembly that is built and consumed immediately in its parent and never stocked: orders explode through it to its own components. A **co-product** or **by-product** line is an output of the parent's production, not an input; it carries the output quantity per base quantity and is received into stock, not issued.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#bill-of-material) | Bill of Material |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Bill of Material | contains | [BOM Component](../../product/product/product-component.md) | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| [Product Version](../../product/product/product-version.md) | governed by | Bill of Material | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| [Engineering Change Order](engineering-change-order.md) | changes | Bill of Material | M:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |

## Lifecycle

- **Draft → Released**: the BOM is approved, on its first release or through an [Engineering Change Order](engineering-change-order.md), and becomes usable by planning and orders from its Effective From date.
- **Released → Superseded**: a later version for the same parent, usage, and plant takes effect; the superseded version stays readable for every order that exploded it. Terminal.
- **Released → Obsolete**: the parent Part is made obsolete; no new order may explode it. Terminal.

## Operations

- create
- release
- explode
- supersede
- make-obsolete

## Integrity rules

1. A released BOM is not edited. A change to components, quantities, or effectivity goes through a released [Engineering Change Order](engineering-change-order.md), which creates a new version or end-dates the affected component lines.
2. Two released versions with the same parent, usage, plant, and alternative number may not have overlapping effectivity periods; release of the second is refused until the first is end-dated.
3. A BOM may not contain its own parent at any level. Release is refused when the multi-level explosion reaches the parent again.
4. Release is refused unless every component Part Revision is itself released (not prototype or obsolete) on the BOM's Effective From date, and every phantom component has a released BOM of its own.
5. Every input line has a quantity greater than zero. A co-product or by-product line is marked as an output and is never issued; its value is credited to the order, not consumed.
6. An order explodes the version effective on its planned start date (or, under serial or lot effectivity, the version effective for the serial or lot being built) and keeps that explosion; a later BOM change does not alter a released order except through the Engineering Change Order's work-in-process disposition.
7. Before a Product Version is released for production, every part of its engineering BOM that is to be made or bought must appear in a released manufacturing BOM for the producing plant (engineering-to-manufacturing BOM reconciliation); differences are allowed only where the manufacturing BOM records the reason (phantom grouping, supplied by customer, made in another plant).
