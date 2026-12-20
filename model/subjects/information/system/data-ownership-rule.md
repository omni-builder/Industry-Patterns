---
type: entity
title: "Data Ownership Rule"
---

# Data Ownership Rule

Subject: [Information Governance](../README.md). ABE: [System](README.md).

## Definition and detail

A rule declaring who may create, update, correct, or approve a particular fact.

Logical attributes: Ownership Rule Identifier; Subject Scope; Attribute Scope; Owning Role; Permitted Operations; Condition; Effective From; Effective Through.

## Source terminology

| Source | Term |
|---|---|
| [modeling-patterns/data-migration.md](../../../../modeling-patterns/data-migration.md#data-ownership-rule) | Data Ownership Rule |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Data Ownership Rule | grants authority to | [System](system.md) | M:1 | [data-migration](../../../../modeling-patterns/data-migration.md) |
