---
type: entity
title: "Beneficial Ownership"
---

# Beneficial Ownership

Subject: [Financial Accounts](../README.md). ABE: [Due Diligence Case](README.md).

Specializes: [Party Relationship](../../party/party/party-relationship.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

An effective-dated relationship identifying natural persons who ultimately own or control a legal entity, arrangement, Account, or assets.

Logical attributes: Ownership Identifier; Owned Party; Beneficial Owner; Ownership Type (direct, indirect); Ownership Percentage; Control Basis (ownership, voting rights, senior managing official, trustee, settlor); Ownership Chain; Effective From; Effective Through; Verification Status; Verified In Case.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#beneficial-ownership) | Beneficial Ownership |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Customer](../../party/party/customer.md) | has | Beneficial Ownership | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| [Due Diligence Case](due-diligence-case.md) | verifies | Beneficial Ownership | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |

## Integrity rules

1. The Beneficial Owner is always a natural person; an intermediate company or trust is part of the ownership chain, not the beneficial owner.
2. Indirect ownership is the product of the percentages along the chain (60% of a company that owns 50% is 30%); the threshold test ([Due Diligence Case](due-diligence-case.md) rule 5) uses the total of direct and indirect holdings.
3. Every legal-entity customer has at least one controlling person recorded, even when no one meets the ownership threshold.
4. A change of ownership or control the customer reports, or the institution learns of, opens an event-driven Due Diligence Case.
