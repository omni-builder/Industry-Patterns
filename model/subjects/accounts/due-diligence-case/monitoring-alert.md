---
type: entity
title: "Monitoring Alert"
---

# Monitoring Alert

Subject: [Financial Accounts](../README.md). ABE: [Due Diligence Case](README.md).

## Definition and detail

A signal that a Party's or Account's activity matched a transaction-monitoring scenario or another detection rule and needs review. It is not a finding of wrongdoing.

Logical attributes: Alert Identifier; Alert Type (money laundering, terrorist financing, fraud, sanctions evasion); Scenario; Scenario Version; Generated Time; Party; Account; Triggering Transactions; Score; Priority; Alert Status; Assigned Analyst; Disposition; Disposition Reason; Disposition Time; Financial Crime Case.

A scenario describes behavior to look for: structured cash deposits just under a reporting threshold, rapid movement of funds in and out, activity out of line with the customer's expected profile, transfers to high-risk jurisdictions.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#monitoring-alert) | Monitoring Alert |
| [BIAN 14.0.0](../../../../references/bian-14.0.0/README.md) service domain | Fraud Evaluation; Regulatory Compliance |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Monitoring Alert | concerns | [Party](../../party/party/party.md) | M:1 | [financial-services](../../../../industry-patterns/financial-services.md) |
| Monitoring Alert | cites | [Financial Transaction](../financial-instruction/financial-transaction.md) | M:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| [Financial Crime Case](financial-crime-case.md) | consolidates | Monitoring Alert | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |

## Lifecycle

- **Generated → Assigned**: the alert is queued by priority and given to an analyst.
- **Assigned → Under Review**: the analyst reviews the activity against the customer's profile and history.
- **Under Review → Closed, No Further Action**: the activity is explained. Terminal.
- **Under Review → Escalated**: the activity remains suspicious and the alert is added to a new or open [Financial Crime Case](financial-crime-case.md). Terminal for the alert.

## Operations

- generate
- assign
- review
- close
- escalate

## Integrity rules

1. An alert is dispositioned within the period the institution sets for its priority (for example 30 days from generation), because the reporting deadline of a resulting case can run from the date suspicious activity was detected.
2. Closing an alert with no further action requires a written reason; a sample of closed alerts is quality-reviewed by someone other than the analyst.
3. A new alert on a Party who already has an open Financial Crime Case is added to that case rather than reviewed alone.
4. Every alert records the scenario version and thresholds that produced it; a change to a scenario is tested and approved before use.
5. Neither the alert nor its review is disclosed to the customer.
