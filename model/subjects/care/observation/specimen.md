---
type: entity
title: "Specimen"
---

# Specimen

Subject: [Health Care](../README.md). ABE: [Observation](README.md).

## Definition and detail

Material collected for examination or testing.

Logical attributes: Specimen Identifier; Specimen Type; Specimen Status; Collected At; Collected By; Body Site; Received At; Container reference.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#specimen) | Specimen |

## Lifecycle

- **Collected → In Transit → Received → Available**; **Any → Unsatisfactory** (rejected for container, volume, labeling or stability) with reason; **Available → Consumed** or **Disposed**. Unsatisfactory, Consumed and Disposed are terminal.

## Operations

- collect
- receive
- reject
- dispose

## Integrity rules

1. A specimen cannot be received without two Patient identifiers matching the order, a collection time and a collector; a mislabeled specimen is rejected, never relabeled.
