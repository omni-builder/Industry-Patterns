---
type: entity
title: "Audit Event"
---

# Audit Event

Subject: [Information Governance](../README.md). ABE: [Consent](README.md).

## Definition and detail

Evidence of access to, or an action upon, protected information or a controlled business function: who acted, on what, when, for what purpose, and with what outcome.

Logical attributes: Audit Event Identifier; Event Type; Occurred At; Actor; Action; Subject; Purpose; Outcome; Source; Correlation Reference.

### In industries

- **Audit Event** (Health Care): Evidence of access to or action upon protected health information; it references the Patient, the actor, the operation, the record, and the policy context.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#audit-event) | Audit Event |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Audit Event | records access or action upon | Patient information (review) | M:1 | [health-care](../../../../industry-patterns/health-care.md) |

## Operations

- record
- query-authorized-audit

## States

recorded

## Rules

Health Care rules:


- [protected-access-must-be-audited](../../care/rules/protected-access-must-be-audited.md)
- [audit-events-are-immutable](../../care/rules/audit-events-are-immutable.md)
