---
type: entity
title: "Equipment Model"
---

# Equipment Model

Subject: [Resources and Assets](../README.md). ABE: [Equipment Model](README.md).

Also known as: Equipment Model (Crane Rental), Equipment Model (Equipment Service).

## Definition and detail

A manufacturer and model definition for a class of Equipment.

Logical attributes: Model Identifier; Manufacturer; Model Name; Equipment Type; Rated Capacity; Configuration Options; Status.

### In industries

- **Equipment Model** (Crane Rental): The manufacturer model of a crane or support unit, with the boom range and transport profile that decide which jobs and routes it suits. Attributes: Model Identifier; Manufacturer; Model Name; Equipment Type; Rated Capacity; Boom Range; Configuration Options; Transport Profile; Status.
- **Equipment Model** (Equipment Service): Make and model designation within a category. Catalog content, not a physical item.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/crane-rental-orchestration.md](../../../../industry-patterns/crane-rental-orchestration.md#equipment-model) | Equipment Model |
| [industry-patterns/equipment-service.md](../../../../industry-patterns/equipment-service.md#equipment-model) | Equipment Model |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Equipment](equipment.md) | is an instance of | Equipment Model | M:1 | [equipment-service](../../../../industry-patterns/equipment-service.md) |
| [Maintenance Requirement](maintenance-requirement.md) | applies to | Equipment Model | M:1 | [equipment-service](../../../../industry-patterns/equipment-service.md) |
| Equipment Model | is classified by | [Equipment Category](../../classification/classification/classification.md) | M:1 | [equipment-service](../../../../industry-patterns/equipment-service.md) |
