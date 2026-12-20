---
type: entity
title: "Party Relationship"
---

# Party Relationship

Subject: [Parties and Roles](../README.md). ABE: [Party](README.md).

## Definition and detail

A typed, time-bounded relationship between two Parties or Party Roles.

Logical attributes: Party Relationship Identifier; Relationship Type; Relationship Status; Effective From; Effective Through; Description.

Examples: Organization employs Person; Organization owns Organization; Agent represents Customer; Provider serves Client.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/cross-industry.md](../../../../industry-patterns/cross-industry.md#party-relationship) | Party Relationship |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Party Relationship | relates from | [Party Role](party-role.md) | M:1 | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| Party Relationship | relates to | [Party Role](party-role.md) | M:1 | [cross-industry](../../../../industry-patterns/cross-industry.md) |

## Operations

- relate
- end-relationship

## Integrity rules

1. A relationship type allows only certain role pairs (employment: an organization employs a person; representation: an agent represents a principal); a relationship between other role types is refused.
2. A relationship's effective period lies within the effective periods of both Parties.
3. Acts that rely on a relationship (signing for an organization, acting as a guardian or agent) check that it was in force on the date of the act.
