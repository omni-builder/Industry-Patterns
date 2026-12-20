---
type: entity
title: "Balance"
---

# Balance

Subject: [Financial Accounts](../README.md). ABE: [Financial Agreement](README.md).

## Definition and detail

A measured amount for an Account, ledger dimension, position, or obligation at a point in time.

Logical attributes: Balance Identifier; Balance Type; Amount; Currency; As Of Time; Value Date; Source; Calculation Reference.

Balance types may include ledger, available, collected, pending, reserved, principal, accrued interest, and credit available.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#balance) | Balance |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Account](account.md) | has | Balance | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
