---
type: entity
title: "Match Candidate"
---

# Match Candidate

Subject: [Information Governance](../README.md). ABE: [External Identifier](README.md).

## Definition and detail

A proposed correspondence between records or Parties.

Logical attributes: Candidate Identifier; Match Score; Match Method; Candidate Status; Created At; Explanation.

## Source terminology

| Source | Term |
|---|---|
| [modeling-patterns/data-migration.md](../../../../modeling-patterns/data-migration.md#match-candidate) | Match Candidate |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Match Candidate | is resolved by | [Match Decision](match-decision.md) | 1:0..1 | [data-migration](../../../../modeling-patterns/data-migration.md) |
