---
type: entity
title: "Financial Agreement"
---

# Financial Agreement

Subject: [Financial Accounts](../README.md). ABE: [Financial Agreement](README.md).

Specializes: [Agreement](../../agreement/agreement/agreement.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

A contract governing a financial relationship, product, facility, or service.

Logical attributes: Agreement Identifier; Agreement Number; Agreement Type (master customer agreement, product agreement); Agreement Status; Master Agreement; Effective Date; Expiration Date; Governing Law; Product Version; Pricing Plan Version; Disclosure Version; Currency Policy; Institution; Accepted Date; Termination Notice Period.

A **master customer agreement** sets the terms of the whole relationship; a **product agreement** under it sets the terms of one product (an account, a card, a loan). Amendments are new versions.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#financial-agreement) | Financial Agreement |
| [BIAN 14.0.0](../../../../references/bian-14.0.0/README.md) service domain | Customer Agreement; Sales Product Agreement |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Product Application](../../request/request/application.md) | establishes | Financial Agreement | 1:0..M | [financial-services](../../../../industry-patterns/financial-services.md) |
| Financial Agreement | governs | [Account](account.md) | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |

## Lifecycle

- **Proposed → Accepted**: the obligated Parties accept the terms after receiving the required disclosures.
- **Accepted → Effective**: the effective date arrives and the conditions of activation are met.
- **Effective → Suspended → Effective**: a default, a legal order, or a review suspends performance and its cure restores it.
- **Effective → Matured or Terminated**: the term ends, or a Party terminates under the agreement. Terminal.

## Operations

- propose
- accept
- activate
- amend
- suspend
- terminate

## Integrity rules

1. Before it becomes Effective, an agreement identifies the institution, the obligated Parties, the Product Version, the governing terms and disclosure version, the currency policy, and the effective date.
2. The Product Version, Pricing Plan, and disclosures must be effective for the jurisdiction on the acceptance date. A later product change binds the agreement only through an amendment under its change-of-terms clause.
3. A change of terms the customer did not request takes effect only after the notice the agreement or regulation requires (for example 45 days before a significant change for a US credit card under Regulation Z, or two months for a payment account under the EU Payment Services Directive).
4. Termination by the institution follows the agreement's notice period, except where law or sanctions require immediate action.
