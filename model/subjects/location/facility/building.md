---
type: entity
title: "Building"
---

# Building

Subject: [Locations and Sites](../README.md). ABE: [Facility](README.md).

## Definition and detail

A structure at a Facility or Site.

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Facility](facility.md) | contains | Building | 1:M | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| Building | contains | [Space](space.md) | 1:M | [cross-industry](../../../../industry-patterns/cross-industry.md) |
