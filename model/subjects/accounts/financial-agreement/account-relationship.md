---
type: entity
title: "Account Relationship"
---

# Account Relationship

Subject: [Financial Accounts](../README.md). ABE: [Financial Agreement](README.md).

## Definition and detail

A relationship among Accounts, such as parent/subaccount, sweep, settlement, offset, linked funding, or servicing relationship.

Logical attributes: Relationship Identifier; Relationship Type; Status; Effective From; Effective Through; Priority; Target Balance; Terms Reference.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#account-relationship) | Account Relationship |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Account Relationship | relates from | [Account](account.md) | M:1 | [financial-services](../../../../industry-patterns/financial-services.md) |
| Account Relationship | relates to | [Account](account.md) | M:1 | [financial-services](../../../../industry-patterns/financial-services.md) |

## Integrity rules

1. Relationships are effective-dated; a parent/subaccount hierarchy has no cycles.
2. A sweep or overdraft-protection transfer runs in the stated priority order and never makes the funding Account's available [Balance](balance.md) negative or exceed its own [Limit](limit.md).
3. An offset relationship (interest calculated on the net of linked balances) links only Accounts of the same owners and currency.
