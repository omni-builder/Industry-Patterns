---
type: entity
title: "Work Instruction"
---

# Work Instruction

Subject: [Work and Projects](../README.md). ABE: [Work Effort](README.md).

## Definition and detail

A controlled, versioned instruction describing how a task or operation is performed.

Logical attributes: Instruction Identifier; Instruction Type; Version; Status; Language; Effective From; Effective Through; Approval Reference.

### In industries

- **Work Instruction** (Manufacturing): the instruction for an Operation in a Routing, with its version effective when the work is executed.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#work-instruction) | Work Instruction |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Operation Definition](../../production/routing/operation-definition.md) | follows | Work Instruction | M:0..1 | [manufacturing](../../../../industry-patterns/manufacturing.md) |
