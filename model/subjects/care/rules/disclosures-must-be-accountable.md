---
type: business-rule
title: "Disclosures Must Be Accountable"
description: "Disclosures of protected health information that a Patient may ask to have accounted for are recorded with date, recipient, description and purpose, and an accounting is provided within 60 days of request."
tags: [health-care, canonical-model, business-rule]
---

# Disclosures Must Be Accountable

## Statement

Each disclosure of a Patient's protected health information outside the organization that is subject to the HIPAA right to an accounting is recorded with its date, recipient (name and, where known, address), a brief description of the information disclosed and the purpose, so that on request the Patient receives an accounting of such disclosures made in the six years before the request.

## Applies To

Disclosures to public-health authorities, for health oversight, judicial and law-enforcement purposes, to coroners, for research without authorization, and other disclosures not excluded from accounting.

## Condition

Protected health information leaves the organization, or the Patient requests an accounting of disclosures.

## Constraint / Result

- Disclosures for treatment, payment and health-care operations, to the Patient, under the Patient's authorization, incidental disclosures, and disclosures of a limited data set are not recorded for accounting (they are still audited).
- An accounting request is answered within 60 days, extendable once by 30 days with a written notice of the reason; the first accounting in any 12 months is free.
- A law-enforcement or health-oversight agency's written request to suspend accounting of its disclosures is honored for the period stated.

## Exceptions

National-security and protective-services disclosures, disclosures to correctional institutions, and disclosures made more than six years before the request are excluded.

## Canonical entities

- [Audit Event](../../information/consent/audit-event.md)
- [Patient](../patient/patient.md)
