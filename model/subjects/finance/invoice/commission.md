---
type: entity
title: "Commission"
---

# Commission

Subject: [Billing and Payments](../README.md). ABE: [Invoice](README.md).

Also known as: Commission (Insurance), Commission or Markup (Travel).

## Definition and detail

Compensation payable to an intermediary (an agent, broker, producer, or distributor) for business it sold or placed, usually a rate applied to a basis amount.

Logical attributes: Commission Identifier; Commission Type; Basis Amount; Rate; Commission Amount; Status; Earned Date; Payable Date.

### In industries

- **Commission** (Insurance): Compensation payable to a Producer for placing or servicing a Policy. Attributes: Commission Identifier; Commission Type; Basis Amount; Rate; Commission Amount; Status; Earned Date; Payable Date.
- **Commission or Markup** (Travel): Distributor compensation or price adjustment. Attributes: Compensation Identifier; Type; Basis Amount; Rate; Amount; Currency; Status; Recipient.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#commission) | Commission |
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#commission-or-markup) | Commission or Markup |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Producer (review) | earns | Commission | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
