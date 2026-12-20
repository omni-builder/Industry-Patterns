---
type: entity
title: "Payment Authorization"
---

# Payment Authorization

Subject: [Billing and Payments](../README.md). ABE: [Payment](README.md).

Specializes: [Transaction Authorization](transaction-authorization.md). Inherit its meaning; apply the refinements below in this context.

Also known as: Payment Authorization (Travel).

## Definition and detail

Approval by a Payment Provider to reserve spending capacity.

Logical attributes: Authorization Identifier; Provider Reference; Requested Amount; Authorized Amount; Currency; Authorization Status; Authorized At; Expires At.

### In industries

- **Payment Authorization** (E-Commerce): The issuer's hold of funds for one tender of an order ([Order Payment](../../request/order/order-payment.md)). It may be captured in several partial captures as shipments leave, increased by an incremental authorization where the scheme allows, reversed (voided) for the uncaptured remainder, and lapses after its validity (commonly about 7 days for cards), so a backorder or preorder is reauthorized before capture. Attributes: Authorization Identifier; Provider Reference; Authorized Amount; Captured Amount; Reversed Amount; Currency; Authorization Status; Authorized At; Expires At; 3-D Secure Result; Address and Security Code Check Results.
- **Payment Authorization** (Travel): Approval to reserve spending capacity for a Booking or change. Attributes: Authorization Identifier; Provider Reference; Amount; Currency; Authorization Status; Authorized At; Expires At.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/e-commerce.md](../../../../industry-patterns/e-commerce.md#payment-authorization) | Payment Authorization |
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#payment-authorization) | Payment Authorization |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Order Payment](../../request/order/order-payment.md) | is authorized by | Payment Authorization | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| Payment Authorization | may produce | [Payment](payment.md) | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
