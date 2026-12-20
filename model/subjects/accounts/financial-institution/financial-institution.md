---
type: entity
title: "Financial Institution"
---

# Financial Institution

Subject: [Financial Accounts](../README.md). ABE: [Financial Institution](README.md).

Specializes: [Organization](../../party/party/organization.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

A legal Party authorized to provide one or more financial services.

Logical attributes: Institution Identifier; Legal Name; Institution Type; Regulatory Status; Jurisdiction; License Reference; Legal Entity Identifier; Business Identifier Code; National Clearing Code; Effective From; Effective Through.

Each legal entity that books business is its own Financial Institution; branches and business units are its [Organization Units](../../party/party/organization-unit.md). A correspondent is another Financial Institution with which an [Account Relationship](../financial-agreement/account-relationship.md) or settlement account is held.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#financial-institution) | Financial Institution |
| [BIAN 14.0.0](../../../../references/bian-14.0.0/README.md) service domain | Legal Entity Directory; Correspondent Bank Directory |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Financial Institution | defines | [Financial Product](../../product/product/financial-product.md) | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| Financial Institution | maintains | [Business Day Calendar](business-day-calendar.md) | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
