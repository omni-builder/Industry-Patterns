---
type: entity
title: "Due Diligence Case"
---

# Due Diligence Case

Subject: [Financial Accounts](../README.md). ABE: [Due Diligence Case](README.md).

Specializes: [Case](../../case/case/case.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

A managed evaluation of identity, ownership, purpose, eligibility, sanctions, adverse information, and financial-crime risk.

Logical attributes: Case Identifier; Case Type; Trigger (onboarding, periodic review, event-driven review); Case Status; Opened Date; Customer Profile; Due Diligence Level (simplified, standard, enhanced); Risk Rating; Risk Factors (customer type, geography, products and channels, politically exposed person status, expected activity); Expected Activity Profile; Source of Funds; Source of Wealth; Assigned Role; Approver; Review Due Date; Decision; Decision Date; Next Review Date.

The case decides two things: whether the institution will take on or keep the relationship, and the customer's **risk rating**, which sets the **due diligence level** and how often the customer is reviewed again.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#due-diligence-case) | Due Diligence Case |
| [BIAN 14.0.0](../../../../references/bian-14.0.0/README.md) service domain | Party Lifecycle Management; Regulatory Compliance |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Due Diligence Case | evaluates | [Customer Profile](../../party/customer-account/customer-account.md) | M:1 | [financial-services](../../../../industry-patterns/financial-services.md) |
| [Product Application](../../request/request/application.md) | triggers | Due Diligence Case | 1:0..1 | [financial-services](../../../../industry-patterns/financial-services.md) |
| Due Diligence Case | reviews | [Screening Result](screening-result.md) | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| Due Diligence Case | verifies | [Beneficial Ownership](beneficial-ownership.md) | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |

## Lifecycle

- **Opened → Gathering Information**: identity evidence, ownership, purpose, and expected activity are requested.
- **Gathering Information → Screening and Assessment**: evidence is verified, the customer and its owners and controllers are screened, and the risk rating is calculated.
- **Screening and Assessment → Pending Approval**: the case needs approval at the level its rating requires (senior management for enhanced due diligence).
- **Pending Approval → Approved**: the relationship is accepted or continued, with any conditions; the next review date is set.
- **Pending Approval → Declined**: the relationship is refused or exited. Terminal.
- **Any open state → Withdrawn**: the applicant withdraws before a decision. Terminal.

Approved is terminal for the case; the next periodic or event-driven review is a new case.

## Operations

- open
- request-information
- assess-risk
- escalate-to-enhanced
- approve
- decline
- schedule-review

## Integrity rules

1. The risk rating is calculated from documented factors by the institution's risk methodology. Overriding it needs a recorded reason and approval by Compliance.
2. A High rating requires enhanced due diligence: verified source of funds and of wealth, senior-management approval, and more frequent review. Politically exposed persons, customers connected with high-risk jurisdictions, and correspondent banking relationships always get enhanced due diligence.
3. Review frequency follows the rating; by default High every 12 months, Medium every 24 to 36 months, Low every 36 to 60 months. An event (a monitoring escalation, adverse media, a change of ownership or control) opens a review at once. An overdue review blocks new products until it is completed.
4. A case is not approved while any [Screening Result](screening-result.md) for the customer, its beneficial owners, or its controllers is an open potential match or a confirmed sanctions match.
5. For a legal-entity customer, every natural person owning 25% or more, and at least one person with significant control, is identified and verified ([Beneficial Ownership](beneficial-ownership.md)); the institution may set a lower threshold (for example 10%) for high-risk customers.
6. The decision preserves the identity evidence, ownership, screening, risk assessment, reviewer, approving authority, rationale, and time. Records are kept at least five years after the relationship ends.
