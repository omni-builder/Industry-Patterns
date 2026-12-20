---
type: entity
title: "Status Transition"
---

# Status Transition

Subject: [Work and Projects](../README.md). ABE: [Status Type](README.md).

## Definition and detail

An allowed change from one Status Type to another.

Logical attributes: Transition Identifier; Transition Name; Trigger Type; Condition Reference; Effective From; Effective Through.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/cross-industry.md](../../../../industry-patterns/cross-industry.md#status-transition) | Status Transition |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Status Transition | goes from | [Status Type](status-type.md) | M:1 | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| Status Transition | goes to | [Status Type](status-type.md) | M:1 | [cross-industry](../../../../industry-patterns/cross-industry.md) |

## Integrity rules

- A Status Transition must be allowed for the subject's current status.
