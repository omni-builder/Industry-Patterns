---
type: entity
title: "Financial Crime Case"
---

# Financial Crime Case

Subject: [Financial Accounts](../README.md). ABE: [Due Diligence Case](README.md).

Specializes: [Case](../../case/case/case.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

An investigation of activity that may be money laundering, terrorist financing, sanctions evasion, or fraud, opened from one or more Monitoring Alerts or referrals, that ends in a decision whether to report it to the authorities and what to do with the customer relationship.

Logical attributes: Case Identifier; Case Type (money laundering, sanctions, fraud); Case Status; Opened Date; Initial Detection Date; Subjects; Alerts; Referral Source; Investigator; Activity Period; Amount Involved; Narrative; Decision (report, no report); Decision Date; Report Due Date; Relationship Action (retain, restrict, exit); Approver.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#financial-crime-case) | Financial Crime Case |
| [BIAN 14.0.0](../../../../references/bian-14.0.0/README.md) service domain | Fraud Resolution; Regulatory Compliance |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Financial Crime Case | consolidates | [Monitoring Alert](monitoring-alert.md) | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| Financial Crime Case | concerns | [Party](../../party/party/party.md) | M:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| Financial Crime Case | may produce | [Suspicious Activity Report](suspicious-activity-report.md) | 1:0..M | [financial-services](../../../../industry-patterns/financial-services.md) |

## Lifecycle

- **Opened → Investigating**: the investigator gathers the activity, the customer's profile and history, and related parties and accounts.
- **Investigating → Decision Pending**: the investigator recommends reporting or not, and a relationship action.
- **Decision Pending → Reported**: the approver agrees to report and the [Suspicious Activity Report](suspicious-activity-report.md) is filed.
- **Decision Pending → Closed, No Report**: the approver agrees the activity is explained. Terminal.
- **Reported → Continuing Activity Review → Reported or Closed**: the activity is reviewed again after the regime's interval, and a continuing-activity report is filed if it has gone on.

## Operations

- open
- add-alert
- recommend
- decide
- close
- reopen

## Integrity rules

1. A report is filed within the period the regime sets after the initial detection of facts that may justify it. Under the US Bank Secrecy Act, for example, that is 30 calendar days, extendable to 60 days when no suspect is identified; continuing activity is reviewed every 90 days, and a continuing report is filed within 120 days of the previous one.
2. A decision not to report records the reasons and the approver.
3. Nothing about the case or a report is disclosed to its subjects; staff who deal with the customer see only the resulting restriction.
4. An exit decision closes the relationship under the notice the agreement requires, unless law requires immediate restriction; it is recorded so that the customer is not re-onboarded without review.
5. Case records and supporting documents are kept for at least five years after the decision or report.
6. When a fraud case involves a loss the customer claims, the customer's claim is handled as a [Transaction Dispute](../financial-instruction/transaction-dispute.md) under its own deadlines.
