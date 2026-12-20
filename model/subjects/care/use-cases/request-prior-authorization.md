---
type: use-case
title: "Request Prior Authorization"
description: "Obtain the Payer's approval, before service, for the services, quantity and dates the Patient's care needs."
tags: [health-care, canonical-model, use-case]
---

# Request Prior Authorization

## Goal

Have an approved authorization, covering the services, quantity and dates of the planned care, on record before the first service the Payer requires it for, or a recorded denial the clinic can act on.

## Actors

Authorization coordinator or Billing Specialist (primary, submits); the ordering or treating Provider (clinical submitter: supplies the documentation and takes part in a peer-to-peer review); [Payer Reviewer](../roles/payer-reviewer.md) (decides); Care Coordinator where one manages the Patient.

## Trigger

An eligibility response or the Payer's authorization list shows the planned service needs authorization; an existing authorization is near exhaustion or expiry and care continues; or a signed order arrives for a service on the list.

## Preconditions

The Patient's coverage is verified for the dates ([Verify Eligibility and Benefits](verify-eligibility-and-benefits.md)); a signed [Health Care Service Request](../../request/request/health-care-service-request.md) or plan of care exists; the clinical documentation (evaluation, progress report, imaging) is signed.

## Input

Payer and coverage; requested service codes and diagnoses; requested quantity in the Payer's unit (visits, units, days); requested dates; rendering Provider and location; urgency; clinical documentation.

## Context

Payers authorize in their own units and blocks (for example 6 physical therapy visits over 30 days, then more on a progress report), decide within their required turnaround (for Medicare Advantage, Medicaid, CHIP and marketplace plans: 72 hours expedited, 7 calendar days standard), and often deny for missing documentation that a peer-to-peer conversation can resolve. Treating without an authorization the Payer requires usually means the provider cannot bill the Patient for it.

## Flow

1. The coordinator assembles the request: service codes, diagnoses, quantity, dates, provider, urgency and documentation, and checks the coverage is effective. *Rules:* [coverage-must-be-effective-on-service-date](../rules/coverage-must-be-effective-on-service-date.md).
2. The request is sent to the Payer ([Prior Authorization.request](../../case/decision/prior-authorization.md#operations)); the decision due date is set from the urgency. *Rules:* [Prior Authorization](../../case/decision/prior-authorization.md#integrity-rules) rule 5.
3. The Payer approves, partly approves or denies; the decision, number, approved quantity, dates and reason are recorded ([Prior Authorization.approve](../../case/decision/prior-authorization.md#operations) or [Prior Authorization.deny](../../case/decision/prior-authorization.md#operations)).
4. The scheduler and treating Provider are told the approved quantity and dates; appointments beyond them are flagged. *Rules:* [Prior Authorization](../../case/decision/prior-authorization.md#integrity-rules) rule 3; [authorization-does-not-replace-consent](../rules/authorization-does-not-replace-consent.md).
5. As services are signed they consume the authorization ([Prior Authorization.consume](../../case/decision/prior-authorization.md#operations)); a cancelled or voided service releases its quantity ([Prior Authorization.release](../../case/decision/prior-authorization.md#operations)). *Rules:* [Prior Authorization](../../case/decision/prior-authorization.md#integrity-rules) rules 2 and 4; [authorized-service-must-match-conditions](../rules/authorized-service-must-match-conditions.md).

## Alternatives / Conditions

- 3a. Pended: the Payer asks for more information ([Prior Authorization.pend](../../case/decision/prior-authorization.md#operations)); the Provider supplies it before the Payer's deadline and the flow resumes at step 3. If the deadline passes, the Payer usually denies.
- 3b. Partly approved: fewer visits or a shorter period; the Provider decides whether to accept and plan within it, or to request reconsideration with more documentation.
- 3c. Denied for medical necessity: the Payer offers a peer-to-peer review; the treating Provider discusses the case with the Payer's reviewer and the outcome is recorded ([Prior Authorization.record-peer-to-peer](../../case/decision/prior-authorization.md#operations)). If the denial stands, the clinic files an [Appeal](../claim-adjudication/appeal.md) ([Work Claim Denial](work-claim-denial.md)), tells the Patient, and offers a financial agreement or another plan of care.
- 3d. Urgent care cannot wait for the decision: the business's urgent-care policy is applied and the reason recorded; a retroactive authorization is requested only where the Payer allows it ([Prior Authorization](../../case/decision/prior-authorization.md#integrity-rules) rule 6).
- 5a. The remaining quantity reaches the alert threshold or the end date is near: an extension request with the latest progress report is prepared ([Prior Authorization.extend](../../case/decision/prior-authorization.md#operations)), and the flow restarts at step 1 for the extension.
- 5b. The authorization expires with quantity unused ([Prior Authorization.expire](../../case/decision/prior-authorization.md#operations)); further visits need a new request.

## Outcome

The services have an approved authorization with a known remaining quantity, or a recorded denial with its reason and next action.

## Output

Prior Authorization with number, status, approved and remaining quantity, dates, and decision reason.

## Postconditions

Every later service and claim line for this Payer references the authorization; the Patient's consent and the clinical order remain independently required.

## Related Use Cases

[Verify Eligibility and Benefits](verify-eligibility-and-benefits.md) precedes it; [Record Therapy Visit and Derive Billable Units](record-therapy-visit.md) consumes it; [Report Therapy Progress](report-therapy-progress.md) supplies extension documentation; [Submit Claim](submit-claim.md) cites it; [Work Claim Denial](work-claim-denial.md) handles its appeal.

## Invoked Entity Operations

[Prior Authorization.request](../../case/decision/prior-authorization.md#operations); [Prior Authorization.pend](../../case/decision/prior-authorization.md#operations); [Prior Authorization.approve](../../case/decision/prior-authorization.md#operations); [Prior Authorization.deny](../../case/decision/prior-authorization.md#operations); [Prior Authorization.record-peer-to-peer](../../case/decision/prior-authorization.md#operations); [Prior Authorization.consume](../../case/decision/prior-authorization.md#operations); [Prior Authorization.release](../../case/decision/prior-authorization.md#operations); [Prior Authorization.extend](../../case/decision/prior-authorization.md#operations); [Prior Authorization.expire](../../case/decision/prior-authorization.md#operations)

## Role definitions

- [Billing Specialist](../roles/billing-specialist.md)
- [Care Coordinator](../roles/care-coordinator.md)
- [Payer Reviewer](../roles/payer-reviewer.md)
- [Provider](../roles/provider.md)
