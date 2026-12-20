---
type: entity
title: "Status Type"
---

# Status Type

Subject: [Work and Projects](../README.md). ABE: [Status Type](README.md).

## Definition and detail

A named condition applicable to a type of business subject.

Logical attributes: Status Type Identifier; Subject Type; Status Code; Status Name; Terminal Indicator.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/cross-industry.md](../../../../industry-patterns/cross-industry.md#status-type) | Status Type |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Status History](status-history.md) | records | Status Type | M:1 | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| [Status Transition](status-transition.md) | goes from | Status Type | M:1 | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| [Status Transition](status-transition.md) | goes to | Status Type | M:1 | [cross-industry](../../../../industry-patterns/cross-industry.md) |

## Lifecycle

- **Active → Retired**: the status is no longer offered for new transitions; records that held it keep it in their history. Terminal.

## Operations

- define
- retire

## Integrity rules

1. A Status Type is unique by subject type and status code.
2. A Status Type cannot be retired while any record currently holds it, or while an active Status Transition leads to it.
3. A terminal Status Type has no outgoing Status Transitions.
