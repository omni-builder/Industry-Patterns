---
type: entity
title: "Corrective Action"
---

# Corrective Action

Subject: [Quality and Inspection](../README.md). ABE: [Quality Plan](README.md).

## Definition and detail

A governed response (corrective and preventive action, CAPA) that removes the cause of one or more [Nonconformances](nonconformance.md), complaints, or audit findings so that they do not recur, and proves that it worked. Containment and disposition deal with the nonconforming items; the corrective action deals with the cause.

Logical attributes: Action Identifier; Action Type (corrective, preventive); Source (nonconformance, customer complaint, audit finding, field failure trend); Problem Statement; Status; Owner; Team; Opened Date; Due Date; Containment Summary; Root Cause; Root Cause Method (5 Whys, cause-and-effect diagram, 8D); Root Cause Category (design, process, material, supplier, method, people, measurement, environment); Planned Actions with Owner and Due Date; Effectiveness Criteria; Effectiveness Check Due; Effectiveness Result; Closed Date.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#corrective-action) | Corrective Action |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Nonconformance](nonconformance.md) | may require | Corrective Action | M:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| Corrective Action | may initiate | [Engineering Change](../../production/bill-of-material/engineering-change.md) | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |

## Lifecycle

- **Open → Root Cause Identified**: the team records the verified root cause.
- **Root Cause Identified → Actions Implemented**: every planned action is done, with evidence.
- **Actions Implemented → Effectiveness Verification**: the monitoring period runs.
- **Effectiveness Verification → Closed**: the effectiveness criteria are met. Terminal.
- **Effectiveness Verification → Root Cause Identified**: the problem recurred; the root cause is reopened.
- **Open → Cancelled**: a duplicate or raised in error, with approval. Terminal.

## Operations

- open
- record-root-cause
- implement-actions
- verify-effectiveness
- close
- cancel

## Integrity rules

1. Actions cannot be approved until a root cause is recorded; an action that only repeats containment (sort, rework, re-inspect) is not accepted as corrective.
2. An action that changes a product, process, or controlled document is carried out through an [Engineering Change](../../production/bill-of-material/engineering-change.md) or document change, which the action references.
3. Closure is refused until effectiveness is verified against the stated criteria after the monitoring period (default: 90 days, or the next three production lots, with no recurrence of the defect).
4. An action past its due date is escalated to the quality manager; a due date is moved only with the reason and approval recorded.
