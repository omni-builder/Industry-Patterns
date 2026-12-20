---
type: entity
title: "Access Restriction"
---

# Access Restriction

Subject: [Information Governance](../README.md). ABE: [Consent](README.md).

## Definition and detail

A rule or directive restricting access, use, or disclosure of specified information.

Logical attributes: Restriction Identifier; Restriction Type; Restriction Status; Scope; Reason; Effective From; Effective Through.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#access-restriction) | Access Restriction |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Access Restriction | protects information about | [Patient](../../care/patient/patient.md) | M:1 | [health-care](../../../../industry-patterns/health-care.md) |
