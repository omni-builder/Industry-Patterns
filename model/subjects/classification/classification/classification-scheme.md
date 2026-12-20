---
type: entity
title: "Classification Scheme"
---

# Classification Scheme

Subject: [Classification](../README.md). ABE: [Classification](README.md).

## Definition and detail

A governed vocabulary or taxonomy.

Logical attributes: Scheme Identifier; Scheme Name; Scheme Version; Scheme Status; Effective From; Effective Through.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/cross-industry.md](../../../../industry-patterns/cross-industry.md#classification-scheme) | Classification Scheme |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Classification Scheme | contains | [Classification](classification.md) | 1:M | [cross-industry](../../../../industry-patterns/cross-industry.md) |

## Integrity rules

1. A published scheme version is not edited: adding, renaming, or retiring categories publishes a new version with its own effective date.
2. A scheme states whether its categories are mutually exclusive for a subject, since assignment rules depend on it.
