---
type: entity
title: "Incident"
---

# Incident

Subject: [Cases and Decisions](../README.md). ABE: [Case](README.md).

Also known as: Incident (Crane Rental), Damage Report (Crane Rental), Adverse Event (Physical Therapy).

## Definition and detail

An unplanned event (an injury, damage, near miss, equipment failure, environmental event, or regulatory concern) recorded with its severity, the immediate response, and any investigation.

Logical attributes: Incident Identifier; Incident Type; Incident Status; Occurred At; Reported At; Location; Severity; Description; Immediate Action; Investigation Reference.

### In industries

- **Incident** (Crane Rental): An injury, damage, near miss, equipment event, environmental event, or regulatory concern arising on a Job. Attributes: Incident Identifier; Incident Type; Incident Status; Occurred At; Reported At; Job Order; Site; Severity; Description; Immediate Action; Investigation Reference.
- **Damage Report** (Crane Rental): A documented change in condition, loss, contamination, or damage. Attributes: Damage Report Identifier; Status; Detected At; Asset or Component; Job Order; Description; Severity; Probable Cause; Responsibility Status; Estimate; Evidence.
- **Adverse Event** (Physical Therapy): An unintended event, symptom escalation, injury, fall, equipment incident, or other safety concern occurring in relation to care. Attributes: Adverse Event Identifier; Event Type; Event Status; Occurred At; Detected At; Patient; Visit; Severity; Description; Immediate Action; Reported By; Review Outcome.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/crane-rental-orchestration.md](../../../../industry-patterns/crane-rental-orchestration.md#incident) | Incident |
| [industry-patterns/crane-rental-orchestration.md](../../../../industry-patterns/crane-rental-orchestration.md#damage-report) | Damage Report |
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#adverse-event) | Adverse Event |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Therapy Visit](../../care/encounter/therapy-visit.md) | records | Adverse Event | 1:0..M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| [Job Order](../../work/work-effort/work-order.md) | records | Incident | 1:M | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| [Return](../../fulfillment/return/return.md) | may produce | Damage Report | 1:M | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |

## Lifecycle

- **Reported → Under Investigation**: the severity calls for an investigation, or the responsible manager opens one.
- **Reported or Under Investigation → Actions Assigned**: corrective and preventive actions are recorded with owners and due dates.
- **Actions Assigned → Closed**: every action is complete and verified; terminal.
- **Reported → Closed**: an incident of low severity is closed with its immediate action only, where policy allows.

## Operations

- report
- classify-severity
- investigate
- assign-action
- notify-authority
- close

## Integrity rules

1. An Incident records when it occurred and when it was reported; a report later than the organization's reporting limit (**default:** end of the shift in which it occurred) is flagged.
2. Where the incident type and severity make it reportable to an authority, the notification and its time are recorded before the deadline the jurisdiction sets (in the US, OSHA requires a work-related fatality to be reported within 8 hours and an in-patient hospitalization, amputation, or loss of an eye within 24 hours).
3. An Incident involving equipment withdraws that equipment's [Release for Service](../decision/release-for-service.md) until it is inspected again.
4. An Incident cannot be closed while any assigned action is open.
