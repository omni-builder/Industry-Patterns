---
type: entity
title: "Match Decision"
---

# Match Decision

Subject: [Information Governance](../README.md). ABE: [External Identifier](README.md).

## Definition and detail

An accepted or rejected identity decision.

Logical attributes: Decision Identifier; Decision Type; Decision Status; Decided At; Decided By; Reason; Evidence Reference.

## Source terminology

| Source | Term |
|---|---|
| [modeling-patterns/data-migration.md](../../../../modeling-patterns/data-migration.md#match-decision) | Match Decision |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Match Decision | may produce | [Merge/Split History](merge-split-history.md) | 1:0..M | [data-migration](../../../../modeling-patterns/data-migration.md) |
| [Match Candidate](match-candidate.md) | is resolved by | Match Decision | 1:0..1 | [data-migration](../../../../modeling-patterns/data-migration.md) |
