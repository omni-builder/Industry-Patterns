---
type: entity
title: "Retention Policy"
---

# Retention Policy

Subject: [Information Governance](../README.md). ABE: [System](README.md).

## Definition and detail

A rule governing how long information and evidence must be retained and how it may be disposed.

Logical attributes: Retention Policy Identifier; Record Class; Retention Period; Trigger Event; Disposition; Jurisdiction; Effective From; Effective Through.

## Source terminology

| Source | Term |
|---|---|
| [modeling-patterns/data-migration.md](../../../../modeling-patterns/data-migration.md#retention-policy) | Retention Policy |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Retention Policy | applies to | [System](system.md) | M:M | [data-migration](../../../../modeling-patterns/data-migration.md) |
