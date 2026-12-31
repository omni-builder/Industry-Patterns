---
type: entity
title: "Note"
---

# Note

Subject: [Documents and Evidence](../README.md).

Also known as: Clinical Note (Health Care), Claim Note (Insurance), Therapy Assessment (Physical Therapy), Visit Note (Physical Therapy), Progress Report (Physical Therapy), Discharge Summary (Physical Therapy).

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
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#encounters-and-clinical-documentation) | Clinical Note |
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#claim-investigation-and-coverage-decisions) | Claim Note |
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#evaluation-and-outcome-measures) | Therapy Assessment |
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#treatment-visits) | Visit Note |
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#progress-and-discharge) | Progress Report |
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#progress-and-discharge) | Discharge Summary |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Encounter](../../care/encounter/encounter.md) | records | Clinical Note | 1:0..M | [health-care](../../../../industry-patterns/health-care.md) |
| [Claim](../../coverage/coverage/insurance-claim.md) | contains | Claim Note | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| [Plan of Care](../../care/care-plan/therapy-plan-of-care.md) | requires | Progress Report | 1:0..M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| [Therapy Episode](../../care/encounter/episode-of-care.md) | concludes with | Discharge Summary | 1:0..1 | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| [Therapy Evaluation](../../care/encounter/therapy-visit.md) | produces | Therapy Assessment | 1:1..M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| [Therapy Visit](../../care/encounter/therapy-visit.md) | has | Visit Note | 1:1..M versions | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
