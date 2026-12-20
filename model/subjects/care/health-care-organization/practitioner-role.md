---
type: entity
title: "Practitioner Role"
---

# Practitioner Role

Subject: [Health Care](../README.md). ABE: [Health Care Organization](README.md).

Specializes: [Party Role](../../party/party/party-role.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

A Provider's role within an Organization, Facility, specialty, or service context.

Logical attributes: Practitioner Role Identifier; Role Type; Specialty; Organization; Locations; Services; Privileges or Scope; Role Status; Effective From; Effective Through; Supervising Provider reference; Supervision Level required.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#practitioner-role) | Practitioner Role |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Provider](provider.md) | performs | Practitioner Role | 1:M | [health-care](../../../../industry-patterns/health-care.md) |
| Practitioner Role | acts for | [Health Care Organization](health-care-organization.md) | M:1 | [health-care](../../../../industry-patterns/health-care.md) |

## Operations

- grant
- restrict
- end

## Integrity rules

1. A role's effective period lies within the period of the Provider's license that the role depends on.
2. A role that requires supervision names a supervising Provider who holds an active role at the same organization during the whole period.
