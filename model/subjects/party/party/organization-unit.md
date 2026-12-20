---
type: entity
title: "Organization Unit"
---

# Organization Unit

Subject: [Parties and Roles](../README.md). ABE: [Party](README.md).

Also known as: Institution Unit (Financial Services).

## Definition and detail

A part of an Organization with its own responsibility: a department, business unit, team, or branch.

### In industries

- **Institution Unit** (Financial Services): A branch, business unit, booking center, or service center of a Financial Institution; the unit an Account belongs to sets its ledger dimensions and servicing responsibility. Attributes: Unit Identifier; Unit Type; Institution; Jurisdiction; Business Day Calendar; Status.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#institution-unit) | Institution Unit |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Financial Institution](../../accounts/financial-institution/financial-institution.md) | has | Institution Unit | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| Institution Unit | services | [Account](../../accounts/financial-agreement/account.md) | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
