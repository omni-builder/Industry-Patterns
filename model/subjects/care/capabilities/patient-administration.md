---
type: capability
title: "Patient Administration"
description: "Establish and maintain trustworthy Patient identity, demographics, contacts, related persons, coverage and guarantor, and keep one record per person."
tags: [health-care, canonical-model, capability]
---

# Patient Administration

## Purpose

Establish and maintain trustworthy Patient identity, demographics, contacts, related persons, coverage and guarantor, and keep one record per person.

## Scope

Registration and duplicate search; identity reconciliation, merge and unmerge; demographic maintenance; related-person authority; coverage capture, payer order (coordination of benefits and Medicare Secondary Payer); eligibility and benefits verification; guarantor and patient account.

## Actors / Roles

- [patient](../roles/patient.md)
- [related-person](../roles/related-person.md)
- [scheduler](../roles/scheduler.md)
- [billing-specialist](../roles/billing-specialist.md)
- [privacy-officer](../roles/privacy-officer.md)

## Entities

- [patient](../patient/patient.md)
- [related-person](../patient/related-person.md)
- [health-coverage](../../coverage/coverage/health-coverage.md)
- [eligibility-verification](../../coverage/coverage/eligibility-verification.md)
- [consent](../../information/consent/consent.md)
- [audit-event](../../information/consent/audit-event.md)

## Use Cases

- [register-patient](../use-cases/register-patient.md)
- [merge-patient-records](../use-cases/merge-patient-records.md)
- [verify-eligibility-and-benefits](../use-cases/verify-eligibility-and-benefits.md)

## Rules

- [patient-identity-must-be-traceable](../rules/patient-identity-must-be-traceable.md)
- [coverage-must-be-effective-on-service-date](../rules/coverage-must-be-effective-on-service-date.md)
- [minimum-necessary-access](../rules/minimum-necessary-access.md)
- [protected-access-must-be-audited](../rules/protected-access-must-be-audited.md)

## Relationships to other capabilities

Enables Access and Scheduling, Care Delivery, Privacy Consent and Audit, and Revenue Cycle. Duplicate and wrong-coverage errors made here surface later as unmatched remittances and denials in Revenue Cycle.
