---
type: entity
title: "Equipment Configuration"
---

# Equipment Configuration

Subject: [Resources and Assets](../README.md). ABE: [Equipment Model](README.md).

Also known as: Crane Configuration (Crane Rental).

## Definition and detail

A planned or actual arrangement of an equipment item's components and settings for a particular use. The configuration, not the equipment alone, determines what the equipment can do in that use.

Logical attributes: Configuration Identifier; Configuration Type; Status; Equipment or Equipment Model; Components; Settings; Use Reference; Effective Time.

### In industries

- **Crane Configuration** (Crane Rental): A planned or actual assembly of a Crane Asset and compatible components for a Job, specified by a Lift Plan; the applicable load chart depends on it. Attributes: Configuration Identifier; Configuration Type; Status; Crane Asset or Model; Boom Length; Jib; Counterweight; Reeving; Outrigger Position; Matting; Applicable Chart Reference; Effective Time.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/crane-rental-orchestration.md](../../../../industry-patterns/crane-rental-orchestration.md#crane-configuration) | Crane Configuration |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Lift Plan](../../document/controlled-document/lift-plan.md) | specifies | Crane Configuration | 1:M | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| Crane Configuration | is defined for | [Equipment Model](equipment-model.md) | M:1 | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| Crane Configuration | is assembled on | [Crane Asset](equipment.md) | M:0..1 | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| Crane Configuration | contains | [Equipment Component](equipment-component.md) | M:M | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
