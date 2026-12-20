---
type: entity
title: "Underwriting Requirement"
---

# Underwriting Requirement

Subject: [Insurance Coverage and Claims](../README.md). ABE: [Underwriting Case](README.md).

## Definition and detail

Information, inspection, evidence, approval, or action required before a decision.

Logical attributes: Requirement Identifier; Requirement Type; Requirement Status; Requested Date; Due Date; Received Date; Source; Waiver Reason.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#underwriting-requirement) | Underwriting Requirement |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Underwriting Case](underwriting-case.md) | contains | Underwriting Requirement | 1:M | [insurance](../../../../industry-patterns/insurance.md) |

## Lifecycle

- **Requested → Received → Satisfied**, or **Requested → Waived** (with reason and authority), or **Requested → Overdue** when the due date passes.

## Integrity rules

1. A requirement deferred to after binding becomes a binding condition with a due date. If it is still unsatisfied on the due date, the Policy is referred for cancellation with the required notice.
2. External data (motor-vehicle reports, credit-based insurance scores, inspections) records its source and retrieval date; it is used only for the purpose and within the period the jurisdiction allows.
