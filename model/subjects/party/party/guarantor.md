---
type: entity
title: "Guarantor"
---

# Guarantor

Subject: [Parties and Roles](../README.md).

## Definition and detail

A Party that accepts financial responsibility for some or all of another Party's obligations or charges if that Party does not pay.

Logical attributes: Guarantor Identifier; Guaranteed Party; Responsibility Status; Effective From; Effective Through.

### In industries

- **Guarantor** (Health Care): A Party accepting financial responsibility for some or all Patient charges. Attributes: Guarantor Identifier; Relationship to Patient; Responsibility Status; Effective From; Effective Through.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#charges-patient-billing-and-payments) | Guarantor |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Patient Account](../../finance/invoice/billing-account.md) | belongs to | Guarantor | M:1 | [health-care](../../../../industry-patterns/health-care.md) |
