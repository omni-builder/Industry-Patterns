---
type: entity
title: "Party"
---

# Party

Subject: [Parties and Roles](../README.md). ABE: [Party](README.md).

## Definition and detail

A person, organization, or other legally or operationally recognized participant.

Logical attributes: Party Identifier; Party Type; Display Name; Legal Name; Party Status; Effective From; Effective Through.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/cross-industry.md](../../../../industry-patterns/cross-industry.md#party) | Party |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Party | specializes as | [Person](person.md) | 1:0..1 | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| Party | specializes as | [Organization](organization.md) | 1:0..1 | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| Party | performs | [Party Role](party-role.md) | 1:M | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| Party | uses | [Contact Mechanism](../contact-mechanism/contact-mechanism.md) | M:M through Party Contact | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| Party | participates through | [Agreement Role](../../agreement/agreement/agreement-role.md) | 1:M | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| Party | has | [Customer Profile](../customer-account/customer-account.md) | 1:M by institution | [financial-services](../../../../industry-patterns/financial-services.md) |
| Party | grants | [Mandate](../../accounts/financial-agreement/mandate.md) | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| Applicant | submits | [Product Application](../../request/request/application.md) | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| Party | submits | [Financial Instruction](../../accounts/financial-instruction/financial-instruction.md) | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| [Mandate](../../accounts/financial-agreement/mandate.md) | authorizes | Party | M:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| [Screening Result](../../accounts/due-diligence-case/screening-result.md) | concerns | Party | M:1 | [financial-services](../../../../industry-patterns/financial-services.md) |
| [Monitoring Alert](../../accounts/due-diligence-case/monitoring-alert.md) | concerns | Party | M:1 | [financial-services](../../../../industry-patterns/financial-services.md) |
| [Financial Crime Case](../../accounts/due-diligence-case/financial-crime-case.md) | concerns | Party | M:M | [financial-services](../../../../industry-patterns/financial-services.md) |

## Lifecycle

- **Prospect → Active**: the Party enters a first role that needs a verified identity (customer, supplier, employee, account holder).
- **Active → Inactive → Active**: the Party has no current role; it is kept, because agreements, transactions, and history refer to it.
- **Active or Inactive → Merged**: the Party is found to duplicate another; its roles, agreements, and contacts move to the surviving Party and it remains only as a reference; terminal.
- **Active or Inactive → Deceased or Dissolved**: a person dies or an organization is dissolved, with the date and evidence; terminal for new roles.

## Operations

- register
- update-identity
- deactivate
- merge
- record-death-or-dissolution

## Integrity rules

1. A Party's identity does not depend on its roles: ending every role does not delete the Party, and a Party with any agreement, transaction, or case is never deleted.
2. A new Party whose government or registration identifier (tax number, company number) equals that of an existing active Party is refused, or sent to match review, rather than created as a duplicate.
3. A merge keeps the surviving Party's identifier, re-points every role, agreement, contact, and case of the merged Party to it, and records the merge so it can be traced or reversed.
4. A legal-name change is effective-dated: documents issued before it keep the name then in force.
5. No new role, agreement, or order may start on or after a Party's date of death or dissolution.
