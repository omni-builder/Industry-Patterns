---
type: entity
title: "Position"
---

# Position

Subject: [Workforce](../README.md). ABE: [Position](README.md).

## Definition and detail

A place in an Organization Unit for one Worker, of a Job, which may be vacant.

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Organization Unit](../../party/party/organization-unit.md) | has | Position | 1:M | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| Position | is of | [Job](job.md) | M:1 | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| [Employment](../worker/employment.md) | fills | Position | M:0..1 | [cross-industry](../../../../industry-patterns/cross-industry.md) |
