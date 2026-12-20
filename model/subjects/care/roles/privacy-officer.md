---
type: role
title: "Privacy Officer"
description: "Owns the organization's privacy policies: access, consent, restrictions and disclosures; reviews audit trails and emergency access; investigates and reports breaches."
tags: [health-care, canonical-model, role]
---

# Privacy Officer

## Purpose

Owns the organization's privacy policies: access, consent, restrictions and disclosures; reviews audit trails and emergency access; investigates and reports breaches. HIPAA requires every covered entity to designate one.

## Responsibilities

- Set the policies for role-based access, minimum necessary, consent forms, restriction requests and emergency access.
- Review every emergency access within the policy's deadline, and sample and alert-driven access regularly.
- Answer Patients' requests for an accounting of disclosures (within 60 days) and decide restriction requests.
- Investigate suspected inappropriate access, apply the sanctions policy, assess breaches and make the required notifications.

## Permissions / Constraints

Reads audit events and the records needed to judge an access, under heightened authorization; every review is itself audited; cannot alter or delete audit events.

## Related Capabilities and Use Cases

[Privacy Consent And Audit](../capabilities/privacy-consent-and-audit.md): [Capture Consent](../use-cases/capture-consent.md), [Invoke Emergency Access](../use-cases/invoke-emergency-access.md), [Review Access Audit](../use-cases/review-access-audit.md); identity-error privacy impact in [Merge Patient Records](../use-cases/merge-patient-records.md). Authorization remains contextual; this role definition alone grants no technical permission.
