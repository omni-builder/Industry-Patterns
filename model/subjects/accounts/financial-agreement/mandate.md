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

Logical attributes: Mandate Identifier; Mandate Type (signing authority, direct debit, power of attorney, third-party access); Mandate Status; Granted By; Authorized Parties; Accounts; Effective From; Effective Through; Action Scope; Amount Limit; Signing Rule (any one, any two, all, by amount band); Creditor Identifier; Mandate Reference; Signature Date; Last Used Date; Revoked Date.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#mandate) | Mandate |
| [BIAN 14.0.0](../../../../references/bian-14.0.0/README.md) service domain | Servicing Mandate; Direct Debit Mandate |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Party](../../party/party/party.md) | grants | Mandate | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| Mandate | authorizes | [Party](../../party/party/party.md) | M:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| Mandate | applies to | [Account](account.md) | M:M | [financial-services](../../../../industry-patterns/financial-services.md) |

## Lifecycle

- **Pending → Active**: the grantor's signature or consent and the authorized parties' identities are verified.
- **Active → Suspended**: a dispute over authority, a reported death, or a fraud concern stops its use pending review.
- **Suspended → Active**: the review confirms the authority.
- **Active or Suspended → Revoked**: the grantor or an authority revokes it. Terminal.
- **Active → Expired**: its end date passes, its grantor's authority ends, or (for a direct-debit mandate) it goes unused for the scheme's lapse period. Terminal.

## Operations

- grant
- verify
- suspend
- revoke
- expire

## Integrity rules

1. An Instruction is authorized only when the initiating Party is an owner or holds an Active Mandate covering the action, Account, and amount, and the number of distinct authorizers its signing rule requires have approved it.
2. Revocation takes effect when received: Instructions authorized before it stand, later ones are refused, and future-dated payments relying on it are cancelled.
3. A direct-debit collection is honored only if it carries the reference and creditor identifier of an Active Mandate; otherwise it is returned as unauthorized. Under SEPA direct-debit rules, for example, a mandate unused for 36 months lapses, and the debtor may claim a refund of an authorized collection within 8 weeks and of an unauthorized one within 13 months.
4. A Mandate ends when the grantor's own authority ends (removal as owner, end of a power of attorney, notification of death).
5. Changes to a signing rule are effective-dated; each Instruction is evaluated against the version in force when it was authorized.
