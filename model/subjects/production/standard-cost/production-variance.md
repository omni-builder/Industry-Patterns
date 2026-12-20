---
type: entity
title: "Production Variance"
---

# Production Variance

Subject: [Production](../README.md). ABE: [Standard Cost](README.md).

## Definition and detail

The difference between the actual cost charged to a [Manufacturing Order](../manufacturing-order/manufacturing-order.md) and the standard cost of its good output, settled when the order closes (or at period end for repetitive production) and split by cause so that it can be acted on.

Logical attributes: Variance Identifier; Manufacturing Order; Period; Variance Category (material usage, material substitution, labor efficiency, labor rate, machine efficiency, scrap, lot size, method or routing change, mix); Amount; Currency; Quantity Basis; Explanation; Explained By; Settled At.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#production-variance) | Production Variance |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Manufacturing Order](../manufacturing-order/manufacturing-order.md) | settles | Production Variance | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |

## Operations

- settle
- explain

## Integrity rules

1. Variances are settled only for an order that is completed. After settlement the order's work-in-process balance is zero: actual cost charged equals standard cost of receipts plus the sum of its variances.
2. Each settled amount has a variance category; an amount that the categories cannot explain is recorded as a remaining variance, not spread across the others.
3. A variance above the business's threshold (default: 10 percent of the order's standard cost, or a fixed amount) requires a written explanation by production or cost accounting before the period is closed.
4. Settled variances are not changed; a correction is a new settlement in the current period.
