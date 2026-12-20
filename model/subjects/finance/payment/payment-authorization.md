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

## Lifecycle

- **Requested → Authorized, Declined, or Challenged**: the issuer or provider decides; a challenge (for example 3-D Secure strong customer authentication) waits for the payer to authenticate and then is Authorized or Declined. Declined is terminal for that attempt.
- **Authorized → Partially Captured → Captured**: amounts are captured against it, each capture producing a [Payment](payment.md); Captured is terminal.
- **Authorized → Authorized (incremented)**: an incremental authorization raises the authorized amount where the payment scheme and merchant category allow it (lodging, car rental, tips).
- **Authorized or Partially Captured → Reversed**: the uncaptured remainder is released to the payer. Terminal.
- **Authorized or Partially Captured → Expired**: the validity period ends before full capture; the remainder can no longer be captured. Terminal.

## Operations

- request
- authorize
- decline
- increment
- capture
- reverse
- expire

## Integrity rules

1. The total captured never exceeds the authorized amount plus the over-capture tolerance the scheme allows (for example for tips or a weight-priced substitution); capturing more needs an incremental or a new authorization.
2. Nothing is captured after the authorization expires or is reversed; a capture still needed is made under a new authorization (a reauthorization), which is a new Payment Authorization referencing the old one.
3. An increment is requested only before expiry and only for a scheme and merchant category that permits incremental authorization; otherwise a separate authorization is obtained.
4. When the order or booking it secures is reduced or cancelled, the uncaptured remainder is reversed promptly (by the end of the next business day by default) rather than left to expire, so the payer's funds are released.
5. The decision, the authentication result, and the address and security-code check results are kept with the authorization; a decline is never retried with a changed amount to evade the decline.
