---
type: entity
title: "Routing"
---

# Routing

Subject: [Production](../README.md). ABE: [Routing](README.md).

## Definition and detail

A versioned sequence or network of [Operation Definitions](operation-definition.md) that makes a Part Revision or Product Version at a plant. A part may have alternate routings (another line, an outsourced step, a manual fallback), chosen by lot size or by the planner.

Logical attributes: Routing Identifier; Part Revision or Product Version; Plant; Routing Type (primary, alternate, rework); Alternate Number; Lot Size From; Lot Size To; Version; Status; Effective From; Effective Through; Standard Lead Time (derived); Change Reference.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#routing) | Routing |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Routing | contains | [Operation Definition](operation-definition.md) | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| [Product Version](../../product/product/product-version.md) | governed by | Routing | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| [Engineering Change Order](../bill-of-material/engineering-change-order.md) | changes | Routing | M:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |

## Lifecycle

- **Draft → Released**: manufacturing engineering approves the routing; orders may use it from its Effective From date.
- **Released → Superseded**: a later version takes effect; orders released earlier keep the old one. Terminal.
- **Released → Obsolete**: the part is no longer made this way. Terminal.

## Operations

- create
- release
- supersede
- make-obsolete

## Integrity rules

1. Release is refused unless every operation names a work center that exists and is active in the routing's plant and has a standard run time or rate.
2. Two released routings of the same type and alternate number for the same part and plant may not have overlapping effectivity or overlapping lot-size ranges.
3. A released routing is changed only through an Engineering Change Order (or a process change order where the business separates process changes); orders already released keep their copied operations.
4. Standard lead time is derived from the operations: queue, setup, run time for the standard lot size divided by the work center's efficiency, wait, and move times, in working time of the plant calendar. It is not typed independently.
