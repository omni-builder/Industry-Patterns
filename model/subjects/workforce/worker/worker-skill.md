---
type: entity
title: "Worker Skill"
---

# Worker Skill

Subject: [Workforce](../README.md). ABE: [Worker](README.md).

Also known as: Technician Skill (Equipment Service).

## Definition and detail

A Worker's holding of a [Skill](skill.md), with the proficiency held and the period it applies. Where the Skill requires certification, the Worker Skill references the [Qualification](qualification.md) that certifies it; the certificate number, issue date, and expiry are recorded on the Qualification, not repeated here.

Logical attributes: Worker Skill Identifier; Worker; Skill; Proficiency Level; Held From; Held Through; Certifying Qualification.

### In industries

- **Technician Skill** (Equipment Service): A Technician's holding of a Skill, used to match Technicians to the Skills a Service Request requires.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/equipment-service.md](../../../../industry-patterns/equipment-service.md#technician-skill) | Technician Skill |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Technician](worker.md) | has | Technician Skill | 1:M | [equipment-service](../../../../industry-patterns/equipment-service.md) |
| Technician Skill | refers to | [Skill](skill.md) | M:1 | [equipment-service](../../../../industry-patterns/equipment-service.md) |

## Integrity rules

1. A Worker Skill whose Skill requires certification counts as held, for assignment, only while its certifying Qualification is valid and unexpired; an expired or missing Qualification means the Skill is not held.
