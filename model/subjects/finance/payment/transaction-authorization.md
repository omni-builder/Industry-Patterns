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

- **Authorization** (Financial Services): An evidence-based decision permitting or declining an Instruction or Transaction. Before approving a debit, it checks the Account's status and restrictions, the initiator's authority under the [Mandate](../../accounts/financial-agreement/mandate.md), every applicable [Limit](../../accounts/financial-agreement/limit.md), the available [Balance](../../accounts/financial-agreement/balance.md) including any overdraft or credit line, fraud risk, and sanctions screening. A card authorization approves (fully or partially) a stated amount and places a [Hold](../../accounts/financial-agreement/hold.md) for it; the card scheme's clearing record later matches the authorization, and the posted transaction replaces the hold. An unmatched authorization expires, commonly after 7 days, or up to 30 days for hotel and car-rental authorizations. Attributes: Authorization Identifier; Authorization Type; Authorization Status; Requested Time; Decision Time; Decision Reason; Requested Amount; Authorized Amount; Currency; Authorization Code; Actor or System; Rule Evidence; Stand-in Indicator.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#authorization) | Authorization |
| [BIAN 14.0.0](../../../../references/bian-14.0.0/README.md) service domain | Transaction Authorization; Card Authorization |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Instruction](../../accounts/financial-instruction/financial-instruction.md) | receives | Authorization | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| Authorization | places | [Hold](../../accounts/financial-agreement/hold.md) | 1:0..1 | [financial-services](../../../../industry-patterns/financial-services.md) |

## Lifecycle

- **Requested → Approved, Partially Approved, Declined, or Referred**: the decision is made on the rules and evidence available at that time; a referral waits for a person with the authority to decide.
- **Approved → Consumed**: the authorized transaction is executed or posted and matched to this authorization.
- **Approved → Reversed**: the requester cancels it before it is consumed, and what it reserved is released.
- **Approved → Expired**: it reaches its expiry without being consumed, and what it reserved is released.

Consumed, Reversed, Expired, and Declined are terminal.

## Operations

- decide
- consume
- reverse
- expire

## Integrity rules

1. A decision records the rules, evidence, and data versions it used, and who or what decided; it is never re-decided in place: a new request gets a new authorization.
2. An approval is for a stated amount and expiry. It may be consumed only up to the authorized amount plus any tolerance the governing terms declare; consuming more needs a new authorization.
3. An expired, reversed, or declined authorization cannot be consumed.
