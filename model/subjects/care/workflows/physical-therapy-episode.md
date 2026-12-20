---
type: workflow
title: "Physical Therapy Episode"
description: "Carry an outpatient physical-therapy episode from referral or direct access through evaluation, certification, authorized treatment visits, progress reports and discharge."
tags: [health-care, physical-therapy, canonical-model, workflow]
---

# Physical Therapy Episode

## Purpose

Carry an outpatient physical-therapy episode from referral or direct access through evaluation, certification, authorized treatment visits, progress reports and discharge, so that care is measured against baselines and every billed visit is certified, authorized and supported by its minutes.

## Trigger

A referral is received, or a Patient asks for therapy by direct access.

## Participants / Roles

Scheduler (front desk); physical therapist and physical therapist assistant (Provider); certifying physician or non-physician practitioner; Care Coordinator (certification and authorization tracking); Billing Specialist; Payer Reviewer.

## Steps

1. [Register Patient](../use-cases/register-patient.md) and [Verify Eligibility And Benefits](../use-cases/verify-eligibility-and-benefits.md) for the therapy service type (visit limits, copayment, authorization requirement, Medicare therapy total for the year).
2. [Schedule Appointment](../use-cases/schedule-appointment.md) for the evaluation; [Check In Patient](../use-cases/check-in-patient.md).
3. [Conduct Initial Evaluation](../use-cases/conduct-initial-evaluation.md): episode opened, baselines, treatment diagnoses, complexity, goals, proposed plan.
4. [Certify Plan Of Care](../use-cases/certify-plan-of-care.md) where the Payer requires it, and [Request Prior Authorization](../use-cases/request-prior-authorization.md) where the Payer requires it; book the visit series to the plan's frequency.
5. For each visit: [Check In Patient](../use-cases/check-in-patient.md), then [Record Therapy Visit And Derive Billable Units](../use-cases/record-therapy-visit.md); charges go to [Claim To Payment](claim-to-payment.md).
6. [Report Therapy Progress](../use-cases/report-therapy-progress.md) at least every 10 treatment days (Medicare) or at the Payer's interval; extend the authorization and recertify the plan when needed.
7. [Discharge Therapy Episode](../use-cases/discharge-therapy-episode.md) when goals are met, progress plateaus, the Patient stops, or the benefit ends.

## Resulting States / Transitions

Episode: planned → active → on hold → active → finished (or cancelled). Plan of care: established → certified → revised or recertified → discontinued. Authorization: requested → approved → consumed → exhausted or expired.

## Exceptions / Alternate Paths

Red flag at evaluation (refer out); direct-access limit reached before physician involvement; certification not returned in 30 days; authorization denied or exhausted mid-episode; Medicare yearly therapy total passes the KX threshold (KX modifier with medical-necessity documentation) or the targeted medical review threshold; assistant supervision not met; Patient stops attending; return for the same condition (reopen).

## Related Use Cases

Linked in the steps above.

## Related Rules

- [coverage-must-be-effective-on-service-date](../rules/coverage-must-be-effective-on-service-date.md)
- [authorized-service-must-match-conditions](../rules/authorized-service-must-match-conditions.md)
- [provider-must-act-within-active-scope](../rules/provider-must-act-within-active-scope.md)
- [episode-must-concern-one-patient](../rules/episode-must-concern-one-patient.md)
- [claim-line-must-trace-to-delivered-service](../rules/claim-line-must-trace-to-delivered-service.md)

## Role definitions

- [Scheduler](../roles/scheduler.md)
- [Provider](../roles/provider.md)
- [Care Coordinator](../roles/care-coordinator.md)
- [Billing Specialist](../roles/billing-specialist.md)
- [Payer Reviewer](../roles/payer-reviewer.md)
- [Patient](../roles/patient.md)
