---
type: entity
title: "Skill"
---

# Skill

Subject: [Workforce](../README.md). ABE: [Worker](README.md).

Also known as: Skill (Professional Services).

## Definition and detail

A named ability or area of expertise that a person can hold and that work can require. Some Skills may be exercised only by a holder with a current certification, a [Qualification](qualification.md). In scheduling, a Skill is a [Resource Capability](../../resource/resource/resource-capability.md) of a person.

Logical attributes: Skill Identifier; Skill Name; Skill Category; Certification Required Indicator; Description.

### In industries

- **Skill** (Equipment Service): An area of technical expertise, flagged when certification is required to exercise it; Service Requests require Skills and Technicians hold them.

- **Skill** (Professional Services): capability, certification, technology, domain, language, or credential; Professionals have Skills and Projects require them.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/equipment-service.md](../../../../industry-patterns/equipment-service.md#skill) | Skill |
| [industry-patterns/professional-services.md](../../../../industry-patterns/professional-services.md#skill) | Skill |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Staffing Request](../staffing-request/staffing-request.md) | requires | Skill | M:M | [professional-services](../../../../industry-patterns/professional-services.md) |
