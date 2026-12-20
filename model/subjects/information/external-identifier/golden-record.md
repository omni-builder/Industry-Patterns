---
type: entity
title: "Golden Record"
---

# Golden Record

Subject: [Information Governance](../README.md). ABE: [External Identifier](README.md).

## Definition and detail

A governed canonical view assembled from one or more source assertions under survivorship and ownership rules.

Logical attributes: Golden Record Identifier; Concept Type; Golden Record Status; Created At; Updated At; Survivorship Rule Version.

## Source terminology

| Source | Term |
|---|---|
| [modeling-patterns/data-migration.md](../../../../modeling-patterns/data-migration.md#golden-record) | Golden Record |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Golden Record | is assembled from | [Record Link](record-link.md) | 1:M | [data-migration](../../../../modeling-patterns/data-migration.md) |
| Golden Record | has | [External Identifier](external-identifier.md) | 1:M | [data-migration](../../../../modeling-patterns/data-migration.md) |
