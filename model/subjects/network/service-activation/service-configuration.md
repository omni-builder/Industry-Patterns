---
type: entity
title: "Service Configuration"
---

# Service Configuration

Subject: [Service Provisioning and Networks](../README.md). ABE: [Service Activation](README.md).

## Definition and detail

A versioned representation of intended or actual Service characteristics and resource relationships.

Logical attributes: Configuration Identifier; Service; Version; Intended or Actual; Configuration Status; Effective From; Effective Through; Source Order; Applied At; Approved By.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#service-configuration) | Service Configuration |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Service Instance](../service-instance/service-instance.md) | has | Service Configuration | 1:M versions | [telecommunications](../../../../industry-patterns/telecommunications.md) |

## Integrity rules

1. An applied configuration version is never edited; a change is a new version from a service order item or an approved network change.
2. When the actual configuration discovered from the network differs from the intended one, the difference is recorded and resolved (realigned or accepted), not overwritten silently.
