---
type: business-rule
title: "Emergency Access Requires Review"
description: "Access to a record beyond the actor's normal permission is allowed only by an explicit emergency-access declaration with a reason, and every such access is reviewed by the Privacy Officer."
tags: [health-care, canonical-model, business-rule]
---

# Emergency Access Requires Review

## Statement

A workforce member may open protected health information that the member's role or the Patient's restrictions would otherwise deny only by declaring emergency access ("break the glass") with a reason, for one Patient, for a limited period, and every declaration is reviewed by the Privacy Officer.

## Applies To

Records of Patients outside the actor's care relationship or department; records with a Patient-requested restriction; sensitive categories (substance-use-disorder treatment records, records of workforce members who are Patients, VIP records).

## Condition

The actor requests access that the role, care relationship or an access restriction denies.

## Constraint / Result

- The actor must state a reason from a defined list (emergency treatment, unconscious Patient, urgent continuity of care) and free text; without one, access is refused.
- Access is granted for that Patient only, for the period the organization sets (commonly 8 hours or the end of the shift), and every record viewed is audited with the declaration.
- A review case is opened for the Privacy Officer, to be completed within the period the organization sets (commonly 2 business days); the reviewer records justified or not justified, and an unjustified access is handled under the sanctions policy and assessed as a possible breach.
- Records protected under 42 CFR Part 2 may be disclosed without consent only for a bona fide medical emergency, and the disclosure is recorded with its date, recipient and nature of the emergency.

## Exceptions

None. A Patient in the actor's assigned care relationship needs no declaration.

## Canonical entities

- [Access Restriction](../../information/consent/access-restriction.md)
- [Audit Event](../../information/consent/audit-event.md)
- [Patient](../patient/patient.md)
