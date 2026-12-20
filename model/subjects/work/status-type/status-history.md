---
type: entity
title: "Status History"
---

# Status History

Subject: [Work and Projects](../README.md). ABE: [Status Type](README.md).

## Definition and detail

Evidence that a subject entered or left a status.

Logical attributes: Status History Identifier; Entered At; Exited At; Reason; Changed By; Event Reference.

Rule: a status field alone is sufficient only when transition rules and history are not material. Otherwise, use the full lifecycle pattern.

### In industries

- **Status History** (Equipment Service): Immutable record of every status transition on tracked entities: subject, from and to status, when, who, and reason.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/cross-industry.md](../../../../industry-patterns/cross-industry.md#status-history) | Status History |
| [industry-patterns/equipment-service.md](../../../../industry-patterns/equipment-service.md#status-history) | Status History |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Business subject (review) | records | Status History | 1:M | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| [Service Work Order](../work-effort/service-work-order.md) | has | Status History | 1:M | [equipment-service](../../../../industry-patterns/equipment-service.md) |

## Operations

- record

## Integrity rules

1. Every status transition of a tracked subject creates exactly one Status History entry, with the from and to status, the time, the actor, and the reason where the transition requires one.
2. Entries are never edited or deleted; an erroneous transition is corrected by a further transition, which is itself recorded.
3. A subject's entries do not overlap in time: each entry's Entered At equals the previous entry's Exited At.
