---
type: entity
title: "Mandate"
---

# Mandate

Subject: [Financial Accounts](../README.md). ABE: [Financial Agreement](README.md).

Specializes: [Authorization](../../case/decision/authorization.md). Inherit its meaning; apply the refinements below in this context.

Also known as: Mandate (Financial Services).

## Definition and detail

A standing authority an account holder grants, defining who may initiate or approve which actions on an Account, within what limits and for what period. A direct-debit mandate is one example: it authorizes a creditor to collect from the Account.

Logical attributes: Mandate Identifier; Mandate Type; Mandate Status; Granted By; Effective From; Effective Through; Action Scope; Amount Limit; Approval Rule.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#mandate) | Mandate |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Party](../../party/party/party.md) | grants | Mandate | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| Mandate | authorizes | Party on Account (review) | M:M | [financial-services](../../../../industry-patterns/financial-services.md) |
