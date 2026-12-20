---
type: entity
title: "Equipment Component"
---

# Equipment Component

Subject: [Resources and Assets](../README.md). ABE: [Equipment Model](README.md).

## Definition and detail

A separately controlled component, attachment, or accessory of an equipment item, with its own identity and status, that can be fitted to compatible equipment.

Logical attributes: Component Identifier; Component Type; Serial or Fleet Number; Status; Current Location; Compatible Model; Certification Status.

### In industries

- **Equipment Component** (Crane Rental): A boom section, jib, counterweight, outrigger mat, hook block, personnel platform, spreader beam, sling set, or remote control, tracked and certified separately from the crane it is fitted to.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/crane-rental-orchestration.md](../../../../industry-patterns/crane-rental-orchestration.md#equipment-component) | Equipment Component |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Crane Configuration](equipment-configuration.md) | contains | Equipment Component | M:M | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
