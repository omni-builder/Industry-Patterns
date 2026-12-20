---
type: business-rule
title: "Minimum Necessary Access"
description: "Uses and disclosures of protected health information for payment and health-care operations are limited to the minimum necessary for the purpose; treatment disclosures and disclosures to the Patient are not."
tags: [health-care, canonical-model, business-rule]
---

# Minimum Necessary Access

## Statement

Every workforce member's access to protected health information is limited by role to the categories of information the role needs. In addition, each use, disclosure or request for payment or health-care operations is limited to the minimum necessary for its purpose. The minimum-necessary limit does not apply to disclosures to, or requests by, a Provider for treatment; to disclosures to the Patient or the Patient's personal representative; to disclosures made under the Patient's signed authorization; or to disclosures required by law.

## Applies To

Workforce access to Patient records by role; disclosures and requests for payment (claims, appeals, records requests from Payers) and for operations (quality review, audits, training); routine and recurring disclosures under standard protocols; non-routine disclosures reviewed one by one.

## Condition

Protected health information is used, disclosed or requested, and the purpose is payment or operations, or the actor's access is evaluated against the actor's role.

## Constraint / Result

- Role-based access: the role's permitted categories (for example a scheduler sees demographics, coverage and appointments, not notes) are applied to every access; access outside them is refused unless emergency access is invoked ([emergency-access-requires-review](emergency-access-requires-review.md)).
- Routine payment and operations disclosures follow a standard protocol naming what is sent (for example a claim and the notes for the dates of service requested, never the whole record).
- Non-routine disclosures are reviewed against criteria by the Privacy Officer or delegate before release.
- A disclosure for treatment, to the Patient, under authorization or required by law is not reduced, but is still audited.

## Exceptions

Disclosures to the Secretary of Health and Human Services for compliance review, and uses required for compliance with HIPAA itself, are outside the minimum-necessary limit. State law or 42 CFR Part 2 may impose stricter limits for some categories of records.

## Canonical entities

- [Patient](../patient/patient.md)
- [Access Restriction](../../information/consent/access-restriction.md)
- [Audit Event](../../information/consent/audit-event.md)
