---
type: entity
title: "Permit"
---

# Permit

Subject: [Cases and Decisions](../README.md). ABE: [Decision](README.md).

Specializes: [Authorization](authorization.md). Inherit its meaning; apply the refinements below in this context.

Also known as: Permit (Crane Rental).

## Definition and detail

Permission from a government body, road authority, site owner, utility, or other regulatory or site authority to carry out regulated work, a movement, or a use of a site, under stated conditions and for a stated period.

Logical attributes: Permit Identifier; Permit Type; Permit Number; Permit Status; Issuing Authority; Effective From; Effective Through; Conditions; Document Reference.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/crane-rental-orchestration.md](../../../../industry-patterns/crane-rental-orchestration.md#permit) | Permit |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Job Order](../../work/work-effort/work-order.md) | requires | Permit | 1:0..M | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| Permit | covers | [Job Site](../../location/site/site.md) | M:1 | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
