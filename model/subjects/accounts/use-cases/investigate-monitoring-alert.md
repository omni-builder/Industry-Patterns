---
type: use-case
title: "Investigate Monitoring Alert"
description: "Review a transaction-monitoring alert, investigate it as a case if needed, and decide whether to report suspicious activity."
tags: [financial-services, canonical-model, use-case]
---

# Investigate Monitoring Alert

## Goal

Review each transaction-monitoring alert promptly, investigate the ones that remain suspicious, and file a suspicious activity report by the deadline when the facts justify it, without alerting the customer.

## Actors

Financial Crime Analyst; Investigator; Compliance Officer (designated reporting officer).

## Trigger

A monitoring scenario generates an alert on a Party's or Account's activity, or a referral arrives from staff, a dispute, or law enforcement.

## Preconditions

The scenario and its thresholds are approved and versioned. The Party has a Customer Profile with an expected activity profile and risk rating.

## Input

Alert with scenario, score, and triggering transactions; the Party's profile, risk rating, and history; related parties and accounts.

## Context

A small-business customer whose expected activity is card receipts of about 20,000 a month receives eleven cash deposits of 9,000–9,800 in three weeks at different branches, followed by a wire to a newly added foreign beneficiary.

## Flow

1. Generate and assign the alert by priority: [Monitoring Alert.generate](../due-diligence-case/monitoring-alert.md#operations); [Monitoring Alert.assign](../due-diligence-case/monitoring-alert.md#operations).
2. Review the activity against the customer's profile, history, and any explanation already on file: [Monitoring Alert.review](../due-diligence-case/monitoring-alert.md#operations). Enforces [Monitoring Alert](../due-diligence-case/monitoring-alert.md) rules 1 and 5.
3. If the activity is explained, close the alert with a written reason: [Monitoring Alert.close](../due-diligence-case/monitoring-alert.md#operations) (rule 2).
4. If it remains suspicious, escalate it to a case, or add it to the Party's open case: [Monitoring Alert.escalate](../due-diligence-case/monitoring-alert.md#operations); [Financial Crime Case.open](../due-diligence-case/financial-crime-case.md#operations) or [Financial Crime Case.add-alert](../due-diligence-case/financial-crime-case.md#operations). Enforces Monitoring Alert rule 3. Record the initial detection date: the reporting clock runs from it.
5. Investigate: the activity, its counterparties, related accounts, and the customer's stated business; write the narrative and recommend report or no report and a relationship action: [Financial Crime Case.recommend](../due-diligence-case/financial-crime-case.md#operations).
6. The approver decides: [Financial Crime Case.decide](../due-diligence-case/financial-crime-case.md#operations). Enforces [Financial Crime Case](../due-diligence-case/financial-crime-case.md) rules 1–2.
7. If reporting, draft, approve, and file the report by the deadline (for example 30 calendar days from initial detection under the US Bank Secrecy Act): [Suspicious Activity Report.draft](../due-diligence-case/suspicious-activity-report.md#operations); [Suspicious Activity Report.approve](../due-diligence-case/suspicious-activity-report.md#operations); [Suspicious Activity Report.file](../due-diligence-case/suspicious-activity-report.md#operations). Enforces [Suspicious Activity Report](../due-diligence-case/suspicious-activity-report.md) rules 1–3.
8. Carry out the relationship action: raise the risk rating and open an event-driven review ([Due Diligence Case.open](../due-diligence-case/due-diligence-case.md#operations)), restrict the Account ([Account.place-restriction](../financial-agreement/account.md#operations)), or exit the relationship with the required notice (Financial Crime Case rule 4).

## Alternatives / Conditions

1. **No suspect identified** (step 7): the filing deadline may extend to 60 days under the US rule.
2. **Activity continues after filing**: review again after 90 days and file a continuing report within 120 days of the previous one ([Financial Crime Case.reopen](../due-diligence-case/financial-crime-case.md#operations)).
3. **Decision not to report** (step 6): the case is closed with the reasons and approver recorded: [Financial Crime Case.close](../due-diligence-case/financial-crime-case.md#operations).
4. **Sanctions nexus found** (step 5): the matter is handled under the sanctions regime as well: block or reject, and report to the sanctions authority ([Screening Result](../due-diligence-case/screening-result.md) rule 3).
5. **Error found in a filed report**: file an amended report referencing the original: [Suspicious Activity Report.amend](../due-diligence-case/suspicious-activity-report.md#operations).
6. **Customer asks why the account is restricted**: staff give the agreement's grounds only; neither the case nor the report is disclosed (Financial Crime Case rule 3).

## Outcome

Every alert is closed with a reason or investigated in a case; suspicious activity is reported on time; the relationship is retained, restricted, or exited.

## Output

Alert dispositions; case narrative and decision; filed report and acknowledgment; relationship action.

## Postconditions

Alerts, case, and report are retained for at least five years and are accessible only to the named roles.

## Related Use Cases

[Open Account](open-account.md); [Resolve Transaction Dispute](resolve-transaction-dispute.md).

## Invoked Entity Operations

[Monitoring Alert.generate](../due-diligence-case/monitoring-alert.md#operations); [Monitoring Alert.assign](../due-diligence-case/monitoring-alert.md#operations); [Monitoring Alert.review](../due-diligence-case/monitoring-alert.md#operations); [Monitoring Alert.close](../due-diligence-case/monitoring-alert.md#operations); [Monitoring Alert.escalate](../due-diligence-case/monitoring-alert.md#operations); [Financial Crime Case.open](../due-diligence-case/financial-crime-case.md#operations); [Financial Crime Case.add-alert](../due-diligence-case/financial-crime-case.md#operations); [Financial Crime Case.recommend](../due-diligence-case/financial-crime-case.md#operations); [Financial Crime Case.decide](../due-diligence-case/financial-crime-case.md#operations); [Financial Crime Case.close](../due-diligence-case/financial-crime-case.md#operations); [Financial Crime Case.reopen](../due-diligence-case/financial-crime-case.md#operations); [Suspicious Activity Report.draft](../due-diligence-case/suspicious-activity-report.md#operations); [Suspicious Activity Report.approve](../due-diligence-case/suspicious-activity-report.md#operations); [Suspicious Activity Report.file](../due-diligence-case/suspicious-activity-report.md#operations); [Suspicious Activity Report.amend](../due-diligence-case/suspicious-activity-report.md#operations); [Due Diligence Case.open](../due-diligence-case/due-diligence-case.md#operations); [Account.place-restriction](../financial-agreement/account.md#operations)
