---
type: entity
title: "Standard Cost"
---

# Standard Cost

Subject: [Production](../README.md). ABE: [Standard Cost](README.md).

## Definition and detail

The predetermined cost of making or buying one unit of a part at a plant for a costing period, broken down by cost element. It values inventory and work in process, and is the baseline against which actual production cost is compared. For made parts it is rolled up from the BOM (component standards times quantity, grossed up for scrap) and the routing (standard hours times work-center rates, plus overhead); for bought parts it is the planned purchase price plus freight and handling.

Logical attributes: Standard Cost Identifier; Part; Plant; Costing Version; Costing Lot Size; Effective From; Material Cost; Labor Cost; Machine Cost; Overhead Cost; Subcontract Cost; Total Unit Cost; Currency; BOM Version Used; Routing Version Used; Status.

Businesses that value inventory at actual or average cost instead of standard still roll up a planned cost per part to quote and to measure variances; the choice is a modeling question of the pattern.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#standard-cost) | Standard Cost |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Standard Cost | values | [Part](../bill-of-material/part.md) | M:1 | [manufacturing](../../../../industry-patterns/manufacturing.md) |

## Lifecycle

- **Draft → Approved**: a cost roll-up is reviewed and approved by cost accounting.
- **Approved → Current**: released at the start of a costing period; on-hand stock is revalued from the previous standard.
- **Current → Historical**: the next standard becomes current. Terminal.

## Operations

- roll-up
- approve
- release

## Integrity rules

1. A part has exactly one current standard cost per plant at any time.
2. A new standard becomes current only at the start of a costing period (default: annually, or quarterly where the business chooses), and its release revalues on-hand stock and open work in process by the difference, recorded as a revaluation.
3. A roll-up uses the BOM and routing versions effective on the new standard's Effective From date and records which versions it used.
4. Total unit cost equals the sum of its cost elements.
