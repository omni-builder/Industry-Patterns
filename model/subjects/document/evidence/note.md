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

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#clinical-note) | Clinical Note |
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#claim-note) | Claim Note |
