---
type: entity
title: "Reinsurance Contract"
---

# Reinsurance Contract

Subject: [Insurance Coverage and Claims](../README.md). ABE: [Reinsurance Contract](README.md).

Specializes: [Agreement](../../agreement/agreement/agreement.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

An Agreement under which a Reinsurer accepts defined insurance risk from an Insurer.

Logical attributes: Reinsurance Contract Identifier; Contract Number; Contract Type (treaty or facultative; proportional or excess of loss); Attachment Basis (risks attaching or losses occurring); Status; Effective Date; Expiration Date; Currency; Reinsurer; Hours Clause (catastrophe contracts).

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#reinsurance-contract) | Reinsurance Contract |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Reinsurance Contract | contains | [Reinsurance Coverage](reinsurance-coverage.md) | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
