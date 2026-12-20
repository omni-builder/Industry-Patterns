---
type: entity
title: "Employment"
---

# Employment

Subject: [Workforce](../README.md). ABE: [Worker](README.md).

## Definition and detail

The time-bounded relationship under which a Worker works for an Organization: employee, contractor, or volunteer.

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Employment | employs | [Worker](worker.md) | M:1 | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| Employment | is with | [Organization](../../party/party/organization.md) | M:1 | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| Employment | fills | [Position](../position/position.md) | M:0..1 | [cross-industry](../../../../industry-patterns/cross-industry.md) |
