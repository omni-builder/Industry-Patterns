---
type: entity
title: "Organization"
---

# Organization

Subject: [Parties and Roles](../README.md). ABE: [Party](README.md).

Also known as: Merchant (E-Commerce).

## Definition and detail

A business, government body, nonprofit, household, team, or other organized Party.

Logical attributes: Organization Name; Legal Form; Registration Number; Parent Organization reference.

### In industries

- **Merchant** (E-Commerce): The legal entity that sells through the storefront and is the seller of record: it publishes the return policy, holds the tax registrations that decide where tax is collected, and owns the merchant accounts that card payments settle into. Attributes: Organization Name; Legal Form; Registration Number; Tax Registrations; Return Policy reference; Merchant Account references.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/e-commerce.md](../../../../industry-patterns/e-commerce.md#merchant) | Merchant |
| [industry-patterns/cross-industry.md](../../../../industry-patterns/cross-industry.md#organization) | Organization |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Party](party.md) | specializes as | Organization | 1:0..1 | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| Merchant | operates | [Channel](../../product/offering/channel.md) | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
