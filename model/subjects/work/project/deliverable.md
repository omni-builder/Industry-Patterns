---
type: entity
title: "Deliverable"
---

# Deliverable

Subject: [Work and Projects](../README.md). ABE: [Project](README.md).

## Definition and detail

A work product that a project or engagement commits to deliver to a customer or other recipient, subject to acceptance.

Logical attributes: Deliverable Identifier; Deliverable Name; Deliverable Type; Deliverable Status; Due Date; Delivery Date; Acceptance Date.

### In industries

- **Deliverable** (Professional Services): a work product delivered to the Client under a Project and accepted by the Client.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/professional-services.md](../../../../industry-patterns/professional-services.md#detailed-logical-model) | Deliverable |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Project](project.md) | produces | Deliverable | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
