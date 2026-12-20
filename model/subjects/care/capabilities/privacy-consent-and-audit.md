---
type: capability
title: "Privacy Consent And Audit"
description: "Govern access, consent, disclosure, provenance and audit of protected health information, including emergency access and the Patient's accounting of disclosures."
tags: [health-care, canonical-model, capability]
---

# Privacy Consent And Audit

## Purpose

Govern access, consent, disclosure, provenance and audit of protected health information, including emergency access and the Patient's accounting of disclosures.

## Scope

Consent, HIPAA authorizations and 42 CFR Part 2 consents; restriction requests; minimum-necessary access by role and purpose; emergency ("break the glass") access with review; audit capture and review; accounting of disclosures; breach assessment and notification.

## Actors / Roles

- [patient](../roles/patient.md)
- [related-person](../roles/related-person.md)
- [provider](../roles/provider.md)
- [privacy-officer](../roles/privacy-officer.md)

## Entities

- [consent](../../information/consent/consent.md)
- [access-restriction](../../information/consent/access-restriction.md)
- [audit-event](../../information/consent/audit-event.md)
- [provenance](../../information/consent/provenance.md)
- [patient](../patient/patient.md)

## Use Cases

- [capture-consent](../use-cases/capture-consent.md)
- [invoke-emergency-access](../use-cases/invoke-emergency-access.md)
- [review-access-audit](../use-cases/review-access-audit.md)

## Rules

- [consent-evaluated-by-purpose-scope-and-time](../rules/consent-evaluated-by-purpose-scope-and-time.md)
- [minimum-necessary-access](../rules/minimum-necessary-access.md)
- [protected-access-must-be-audited](../rules/protected-access-must-be-audited.md)
- [audit-events-are-immutable](../rules/audit-events-are-immutable.md)
- [emergency-access-requires-review](../rules/emergency-access-requires-review.md)
- [disclosures-must-be-accountable](../rules/disclosures-must-be-accountable.md)

## Relationships to other capabilities

Constrains every other capability.
