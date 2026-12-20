---
type: entity
title: "Commitment"
---

# Commitment

Subject: [Agreements and Entitlements](../README.md). ABE: [Agreement](README.md).

Also known as: Minimum Term Commitment (Telecommunications).

## Definition and detail

An obligation by a Party to perform, deliver, pay, refrain, or meet a condition.

Logical attributes: Commitment Identifier; Commitment Type; Commitment Status; Due Date; Fulfilled Date; Description.

### In industries

- **Minimum Term Commitment** (Telecommunications): The customer's undertaking to keep a Product Instance for a term (12, 24, or 36 months) in return for a discount or a subsidized device. Ending it early raises the early termination charge the agreement states (commonly the remaining monthly discount or a declining fee), waived for provider fault or the customer's regulatory right to exit after a price rise. Attributes: Commitment Identifier; Product Instance; Term Months; Start Date; Commitment End; Early Termination Charge Rule; Status.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#minimum-term-commitment) | Minimum Term Commitment |
| [industry-patterns/cross-industry.md](../../../../industry-patterns/cross-industry.md#commitment) | Commitment |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Customer Agreement](agreement.md) | establishes | Minimum Term Commitment | 1:0..M | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| [Agreement](agreement.md) | establishes | Commitment | 1:M | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| [Fulfillment](../../fulfillment/fulfillment/fulfillment.md) | satisfies | Commitment | M:M | [cross-industry](../../../../industry-patterns/cross-industry.md) |
