---
type: capability
title: "Revenue Cycle"
description: "Turn authorized, documented care into accurate claims, post what payers pay and adjust, work denials, and bill the Patient only what the Patient owes."
tags: [health-care, canonical-model, capability]
---

# Revenue Cycle

## Purpose

Turn authorized, documented care into accurate claims, post what payers pay and adjust, work denials, and bill the Patient only what the Patient owes.

## Scope

Front end: eligibility and benefits, prior authorization, estimates. Middle: charge capture from signed services (for therapy, units derived at the visit), coding, claim scrubbing. Back end: claim submission, acknowledgment and rejection, remittance posting with adjustment group and reason codes, secondary billing, denial work and appeals, patient statements and payments, write-offs. Key measures: clean-claim rate, denial rate and preventable share, days in accounts receivable, net collection rate.

## Actors / Roles

- [billing-specialist](../roles/billing-specialist.md)
- [payer-reviewer](../roles/payer-reviewer.md)
- [provider](../roles/provider.md)
- [scheduler](../roles/scheduler.md)

## Entities

- [health-coverage](../../coverage/coverage/health-coverage.md)
- [eligibility-verification](../../coverage/coverage/eligibility-verification.md)
- [prior-authorization](../../case/decision/prior-authorization.md)
- [therapy-visit](../encounter/therapy-visit.md)
- [service-delivery](../../fulfillment/fulfillment/fulfillment.md)
- [health-care-claim](../../coverage/coverage/health-care-claim.md)
- [claim-line](../../coverage/coverage/claim-line.md)
- [claim-adjudication](../claim-adjudication/claim-adjudication.md)
- [claim-adjustment](../claim-adjudication/claim-adjustment.md)
- [remittance-advice](../claim-adjudication/remittance-advice.md)
- [claim-denial](../claim-adjudication/claim-denial.md)
- [appeal](../claim-adjudication/appeal.md)

## Use Cases

- [verify-eligibility-and-benefits](../use-cases/verify-eligibility-and-benefits.md)
- [request-prior-authorization](../use-cases/request-prior-authorization.md)
- [record-therapy-visit](../use-cases/record-therapy-visit.md)
- [submit-claim](../use-cases/submit-claim.md)
- [post-remittance](../use-cases/post-remittance.md)
- [work-claim-denial](../use-cases/work-claim-denial.md)

## Rules

- [coverage-must-be-effective-on-service-date](../rules/coverage-must-be-effective-on-service-date.md)
- [authorized-service-must-match-conditions](../rules/authorized-service-must-match-conditions.md)
- [authorization-does-not-replace-consent](../rules/authorization-does-not-replace-consent.md)
- [claim-line-must-trace-to-delivered-service](../rules/claim-line-must-trace-to-delivered-service.md)
- [claim-totals-must-reconcile](../rules/claim-totals-must-reconcile.md)

## Relationships to other capabilities

Consumes identity and coverage from Patient Administration and signed services from Care Delivery; its authorization status gates Access and Scheduling.
