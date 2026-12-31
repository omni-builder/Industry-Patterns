---
type: entity
title: "Agreement Role"
---

# Agreement Role

Subject: [Agreements and Entitlements](../README.md).

Also known as: Policy Party (Insurance), Subscription Party (Telecommunications).

## Definition and detail

The capacity in which a Party participates in an Agreement.

Logical attributes: Agreement Role Identifier; Role Type; Effective From; Effective Through.

Examples: buyer, seller, policyholder, insurer, client, provider, guarantor, or beneficiary.

### In industries

- **Policy Party** (Insurance): A Party participating in a Policy in a stated role. Attributes: Policy Party Identifier; Role Type; Role Status; Effective From; Effective Through; Interest Percentage.
- **Subscription Party** (Telecommunications): A Party participating in a Subscription in a defined role. Attributes: Subscription Party Identifier; Party; Role Type; Status; Effective From; Effective Through; Authority.
- **Agreement Role** (Equipment Service): Capacity in which a party participates in an agreement (buyer, seller, lessee, lessor, guarantor).

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/cross-industry.md](../../../../industry-patterns/cross-industry.md#agreement-role) | Agreement Role |
| [industry-patterns/equipment-service.md](../../../../industry-patterns/equipment-service.md#equipment-sales-and-lease) | Agreement Role |
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#policy-issuance-and-servicing) | Policy Party |
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#customers-accounts-and-subscriptions) | Subscription Party |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Agreement](agreement.md) | includes | Agreement Role | 1:M | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| [Party](../../party/party/party.md) | participates through | Agreement Role | 1:M | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| [Policy](../../coverage/policy/policy.md) | has | Policy Party | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| [Equipment Agreement](agreement.md) | has | Agreement Role | 1:M | [equipment-service](../../../../industry-patterns/equipment-service.md) |

## Operations

- add-party
- replace-party
- end-role

## Integrity rules

1. An Agreement Role must be active within the relevant Agreement period.
2. Each role the Agreement type requires has at least one Party in it from execution onward; a change that would leave a required role empty is refused.
3. A Party accepting an Agreement on behalf of an Organization must hold signing authority for it on the date of acceptance (a recorded [Party Relationship](../../party/party/party-relationship.md) or delegation); acceptance by a Party without it does not execute the Agreement.
4. Replacing a Party in a role (assignment or novation) ends the old role on a stated date and starts a new one; the old role is kept, never overwritten.
