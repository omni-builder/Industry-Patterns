---
type: entity
title: "Communication"
---

# Communication

Subject: [Documents and Evidence](../README.md). ABE: [Evidence](README.md).

Also known as: Clinical Communication (Physical Therapy).

## Definition and detail

A message or conversation exchanged between parties about a business matter, recorded with its sender, recipients, time, and subject.

Logical attributes: Communication Identifier; Communication Type; Status; Occurred At; Sender; Recipient; Subject; Summary; Context reference; Follow-up Required.

### In industries

- **Clinical Communication** (Physical Therapy): A communication with a Patient, Provider, caregiver, Payer, employer, or case manager concerning care in a therapy Episode. Attributes: Communication Identifier; Communication Type; Status; Occurred At; Sender; Recipient; Subject; Summary; Episode; Follow-up Required.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#clinical-communication) | Clinical Communication |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Clinical Communication | concerns | [Patient](../../care/patient/patient.md) | M:0..1 | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
