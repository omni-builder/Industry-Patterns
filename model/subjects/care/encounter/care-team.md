---
type: entity
title: "Care Team"
---

# Care Team

Subject: [Health Care](../README.md). ABE: [Encounter](README.md).

## Definition and detail

A group of participants, each in a stated role, who share responsibility for a Patient's care in an Episode of Care, a Medical Case or a Care Plan.

Logical attributes: Care Team Identifier; Care Team Name; Care Team Status; Patient; Members (Party, role, responsibility, effective period); Managing Organization; Effective From; Effective Through.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#care-team) | Care Team |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Care Team | supports | [Episode of Care](episode-of-care.md) | M:M | [health-care](../../../../industry-patterns/health-care.md) |
| Care Team | supports | [Medical Case](medical-case.md) | M:M | [health-care](../../../../industry-patterns/health-care.md) |
| Care Team | supports | [Care Plan](../care-plan/care-plan.md) | M:M | [health-care](../../../../industry-patterns/health-care.md) |
| Care Team | contains | [Care Team Member](../../party/party/party-role.md) | 1:M | [health-care](../../../../industry-patterns/health-care.md) |

## Lifecycle

- **Proposed → Active**: the members and the accountable lead are confirmed.
- **Active → Inactive**: the episode, case or plan it supports ends; terminal. Membership changes are dated, not overwritten.

## Operations

- form
- add-member
- end-membership
- dissolve

## Integrity rules

1. An active Care Team has exactly one member designated as the accountable lead at any date.
2. A member's access to the Patient's record through the team ends on the member's end date.
