---
type: entity
title: "Classification Assignment"
---

# Classification Assignment

Subject: [Classification](../README.md). ABE: [Classification](README.md).

## Definition and detail

A time-bounded assignment of a Classification to a business subject.

Logical attributes: Assignment Identifier; Subject Type; Assigned Date; Effective From; Effective Through; Assignment Source.

Rule: use classification when categories vary by organization, jurisdiction, or time; use a first-class concept when the category has its own behavior and relationships.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/cross-industry.md](../../../../industry-patterns/cross-industry.md#classification-assignment) | Classification Assignment |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Classification Assignment | applies | [Classification](classification.md) | M:1 | [cross-industry](../../../../industry-patterns/cross-industry.md) |

## Operations

- assign
- reclassify
- end-assignment

## Integrity rules

1. In a scheme whose categories are mutually exclusive, a subject has at most one assignment from that scheme on any date; a new one ends the previous one the day before it starts.
2. An assignment may use only a Classification that is active on the assignment's effective-from date.
3. Reclassification ends the old assignment and starts a new one; the old assignment and its source are kept, so reports for past periods use the classification then in force.
