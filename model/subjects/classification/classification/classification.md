---
type: entity
title: "Classification"
---

# Classification

Subject: [Classification](../README.md). ABE: [Classification](README.md).

Also known as: Lift Classification (Crane Rental), Category (E-Commerce), Equipment Category (Equipment Service).

## Definition and detail

A category within a Classification Scheme.

Logical attributes: Classification Identifier; Classification Code; Classification Name; Description; Parent Classification reference; Effective From; Effective Through.

### In industries

- **Category** (E-Commerce): A node of the merchandising tree of a Catalog (Women › Shoes › Running) that classifies Offerings for navigation; categories are also used as conditions of promotions, return-policy exceptions, and tax codes. Attributes: Category Identifier; Category Name; Parent Category; Catalog; Sequence; Effective From; Effective Through.
- **Lift Classification** (Crane Rental): The class of a crane lift (commonly standard, critical, and engineered) that decides how much planning, review, and approval its [Lift Plan](../../document/controlled-document/lift-plan.md) needs. The criteria are business policy, usually percent of rated capacity, multi-crane lifts, personnel lifts, proximity to power lines, and lifts over occupied areas; the default criteria are on the Lift Plan page. Attributes: Classification Code; Criteria; Required Approvals; Required Planning Documents.
- **Equipment Category** (Equipment Service): The functional class of equipment (excavator, forklift, generator, compressor) that decides the skills a job requires and the maintenance requirements and checklists that apply.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/e-commerce.md](../../../../industry-patterns/e-commerce.md#category) | Category |
| [industry-patterns/cross-industry.md](../../../../industry-patterns/cross-industry.md#classification) | Classification |
| [industry-patterns/crane-rental-orchestration.md](../../../../industry-patterns/crane-rental-orchestration.md#lift-classification) | Lift Classification |
| [industry-patterns/equipment-service.md](../../../../industry-patterns/equipment-service.md#equipment-category) | Equipment Category |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Catalog](../../product/offering/catalog.md) | contains | Category | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| Category | classifies | [Offering](../../product/offering/offering.md) | M:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| [Classification Scheme](classification-scheme.md) | contains | Classification | 1:M | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| Classification | has parent | Classification | M:0..1 | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| [Lift Plan](../../document/controlled-document/lift-plan.md) | is classified as | Lift Classification | M:1 | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |

## Lifecycle

- **Proposed → Active**: the scheme owner approves the category from its effective date.
- **Active → Retired**: the category is no longer assigned from its effective-through date; existing assignments keep it as history; terminal.

## Operations

- propose
- activate
- retire
- move

## Integrity rules

1. A Classification Code is unique within its scheme version.
2. A parent Classification belongs to the same scheme, and the hierarchy has no cycles.
3. A retired Classification cannot be newly assigned; assignments made while it was active keep it.
