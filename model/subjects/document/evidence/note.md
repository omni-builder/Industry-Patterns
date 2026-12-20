---
type: entity
title: "Note"
---

# Note

Subject: [Documents and Evidence](../README.md). ABE: [Evidence](README.md).

Also known as: Clinical Note (Health Care), Claim Note (Insurance).

## Definition and detail

A versioned narrative record written by a named author in a declared context, such as an encounter, claim, case, account, or job. A correction supersedes a note rather than overwriting it.

Logical attributes: Note Identifier; Note Type; Note Status; Authored At; Author; Text; Context reference; Version; Supersedes Note reference.

### In industries

- **Clinical Note** (Health Care): A versioned clinical narrative authored in the context of an Encounter. Attributes: Note Identifier; Note Type; Note Status; Authored At; Author; Encounter reference; Version; Supersedes Note reference.

- **Claim Note** (Insurance): A versioned narrative record of significant Claim activity or reasoning. Attributes: Claim Note Identifier; Note Type; Note Status; Authored At; Author; Text; Supersedes Note Reference.
- **Visit Note, Therapy Assessment, Progress Report, Discharge Summary** (Physical Therapy): Clinical Notes of a therapy episode: the daily note of each [Therapy Visit](../../care/encounter/therapy-visit.md) (interventions, minutes, response); the physical therapist's assessment at evaluation; the progress report due at least every 10 treatment days for Medicare ([Therapy Plan of Care](../../care/care-plan/therapy-plan-of-care.md)); and the discharge summary with final outcomes against baseline. Only a physical therapist writes the evaluation, progress report and discharge summary.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#clinical-note) | Clinical Note |
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#claim-note) | Claim Note |
