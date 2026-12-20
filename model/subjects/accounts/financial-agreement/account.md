---
type: entity
title: "Account"
---

# Account

Subject: [Financial Accounts](../README.md). ABE: [Financial Agreement](README.md).

## Definition and detail

An operational record used to hold, track, service, or report financial value or obligations under an Agreement.

Logical attributes: Account Identifier; Account Number; Account Type; Account Status; Currency; Opened Date; Closed Date; Product Version; Servicing Unit; Ownership Type (individual, joint, trust, business, custodial); Signing Rule; Restrictions; Last Customer-Initiated Activity Date; Dormancy Date; Statement Cycle; Business Day Calendar.

An Account is not the accounting ledger. It is a customer or operational arrangement; [Ledger Accounts](../../accounting/ledger-account/ledger-account.md) and [Journal Entries](../../accounting/journal-entry/journal-entry.md) provide the controlled accounting representation of its movements.

Account Status records where the Account is in its life. **Restrictions** are a separate dimension: a debit block, a credit block, a full freeze, or a legal hold, each with its own source, reason, authority, and end or review date. Several may apply at once, and lifting one does not change the status.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#account) | Account |
| [BIAN 14.0.0](../../../../references/bian-14.0.0/README.md) service domain | Current Account; Savings Account; Term Deposit; Corporate Current Account |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Financial Agreement](financial-agreement.md) | governs | Account | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| Account | has | [Account Party](../../party/party/party-role.md) | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| Account | relates to | Account | M:M through Account Relationship | [financial-services](../../../../industry-patterns/financial-services.md) |
| Account | has | [Balance](balance.md) | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| Account | has | [Limit](limit.md) | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| Account | has | [Hold](hold.md) | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| Account | produces | [Statement](statement.md) | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| Account | receives | [Financial Instruction](../financial-instruction/financial-instruction.md) | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| Account | accrues | [Interest Accrual](../financial-instruction/interest-accrual.md) | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| [Mandate](mandate.md) | applies to | Account | M:M | [financial-services](../../../../industry-patterns/financial-services.md) |

## Lifecycle

- **Pending → Active**: every owner's [Due Diligence Case](../due-diligence-case/due-diligence-case.md) is approved, the [Financial Agreement](financial-agreement.md) is accepted, and the account is opened (and, where the product requires it, funded).
- **Pending → Declined or Withdrawn**: onboarding fails or the applicant withdraws. Terminal.
- **Active → Inactive → Dormant**: no customer-initiated activity for the inactivity period of the Product Version (commonly 12 months to Inactive and 24 months to Dormant).
- **Inactive or Dormant → Active**: the owner initiates activity or makes contact and, for a dormant account, is re-verified.
- **Dormant → Escheated**: the unclaimed-property period of the owner's jurisdiction ends (commonly 3 to 5 years of dormancy) without owner contact; the balance is remitted to the authority and the account is closed.
- **Active, Inactive, or Dormant → Closed**: by the owner or the institution, once the closing conditions are met.
- **Active → Charged Off**: an overdrawn deposit account stays unpaid beyond the institution's limit (commonly 60 days); the overdraft is written off and the account closed to new activity while collection continues.

Closed, Escheated, Declined, and Withdrawn are terminal.

## Operations

- open
- add-party
- remove-party
- place-restriction
- lift-restriction
- mark-dormant
- reactivate
- escheat
- close

## Integrity rules

1. An Account has at least one owner [Account Party](../../party/party/party-role.md) at all times; removing the last owner is refused. A joint account records its ownership type and signing rule (any one, any two, all).
2. An Account is not opened while any owner's [Due Diligence Case](../due-diligence-case/due-diligence-case.md) is unapproved, or while a [Screening Result](../due-diligence-case/screening-result.md) for an owner or controlling person is an open potential match or a confirmed sanctions match.
3. Status and restrictions decide what is allowed: a debit block refuses debit Instructions but accepts credits; a full freeze refuses both; a legal hold restricts only the amount its [Hold](hold.md) states. Every restriction records source, reason, authority, scope, and start and end or review date, and is lifted only by its source or a role with equal authority.
4. Dormancy counts from the last customer-initiated activity; interest credits, fees, and other institution-initiated transactions do not reset it. A dormant account refuses outbound debits until the owner is re-verified.
5. Before escheatment, the institution sends the owner a notice at the last known address within the window the jurisdiction sets (for example 60 to 120 days before the report date); owner contact or customer-initiated activity stops escheatment. The remittance records the owner details and the amount.
6. An Account closes only when, after final interest and fees, its ledger balance is zero, no [Hold](hold.md) is active, no Instruction or uncleared item is pending, and no restriction or legal process forbids closure.
7. An Account Number is never reused, even after the account closes.
