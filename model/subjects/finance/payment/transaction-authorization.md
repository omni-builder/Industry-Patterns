---
type: entity
title: "Transaction Authorization"
---

# Transaction Authorization

Subject: [Billing and Payments](../README.md). ABE: [Payment](README.md).

Specializes: [Authorization](../../case/decision/authorization.md). Inherit its meaning; apply the refinements below in this context.

Also known as: Authorization (Financial Services).

## Definition and detail

A decision to approve or decline one transaction or instruction, for a stated amount and until a stated expiry, based on the rules and evidence available when it is requested. [Payment Authorization](payment-authorization.md) specializes it for a payment provider reserving spending capacity.

Logical attributes: Authorization Identifier; Authorization Status; Requested Time; Decision Time; Decision; Decision Reason; Authorized Amount; Currency; Expires At.

### In industries

- **Authorization** (Financial Services): An evidence-based decision permitting or declining an Instruction or Transaction. Attributes: Authorization Identifier; Authorization Type; Authorization Status; Requested Time; Decision Time; Decision Reason; Authorized Amount; Currency; Actor or System; Rule Evidence.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#authorization) | Authorization |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Instruction](../../accounts/financial-instruction/financial-instruction.md) | receives | Authorization | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
