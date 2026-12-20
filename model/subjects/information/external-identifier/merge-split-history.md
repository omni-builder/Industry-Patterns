---
type: entity
title: "Merge/Split History"
---

# Merge/Split History

Subject: [Information Governance](../README.md). ABE: [External Identifier](README.md).

## Definition and detail

Immutable evidence that canonical identities were merged or separated.

Logical attributes: Identity Change Identifier; Change Type; Effective At; Changed By; Reason; Prior Identity reference; Resulting Identity reference.

## Source terminology

| Source | Term |
|---|---|
| [modeling-patterns/data-migration.md](../../../../modeling-patterns/data-migration.md#mergesplit-history) | Merge/Split History |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Match Decision](match-decision.md) | may produce | Merge/Split History | 1:0..M | [data-migration](../../../../modeling-patterns/data-migration.md) |
