---
type: entity
title: "Position Requirement"
---

# Position Requirement

Subject: [Workforce](../README.md). ABE: [Position](README.md).

## Definition and detail

A Skill, Qualification, or condition a Position requires.

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Position](position.md) | has | Position Requirement | 1:M | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| Position Requirement | specifies | [Skill](../worker/skill.md) | M:0..1 | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| Position Requirement | specifies | [Qualification](../worker/qualification.md) | M:0..1 | [cross-industry](../../../../industry-patterns/cross-industry.md) |
