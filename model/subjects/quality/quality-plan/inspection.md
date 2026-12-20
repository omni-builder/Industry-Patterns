---
type: entity
title: "Inspection"
---

# Inspection

Subject: [Quality and Inspection](../README.md). ABE: [Quality Plan](README.md).

Also known as: Inspection (Crane Rental).

## Definition and detail

A controlled evaluation of material, process, output, equipment, or environment against stated requirements, ending in a decision on what was inspected: accepted, rejected, or accepted under a recorded concession.

Logical attributes: Inspection Identifier; Inspection Type; Status; Inspected Object; Source (receipt, operation, output, schedule, visit); Quantity Inspected; Sample Size; Inspector; Inspected At; Quality Plan Version; Decision; Decided By; Decided At.

### In industries

- **Inspection** (Manufacturing): An inspection lot created when material is received (incoming inspection), when an inspection-point operation reports quantity, or when finished output is received; its decision releases or rejects the stock. Attributes: Inspection Identifier; Inspection Type (receiving, first article, in-process, final); Material Lot or Production Output; Supplier; Lot Quantity; Sample Size; Quality Plan Version; Inspector; Decision; Usage Decision Date.
- **Inspection** (Crane Rental): A documented examination of Equipment, Component, configuration, setup, or work condition. Attributes: Inspection Identifier; Inspection Type; Inspection Status; Inspected At; Inspector; Asset or Component; Job Order; Result; Finding Count; Document Reference. Cadence (shift, monthly, annual, post-assembly, after repair; wire rope; load test) is on [Release for Service](../../case/decision/release-for-service.md).

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/crane-rental-orchestration.md](../../../../industry-patterns/crane-rental-orchestration.md#inspection) | Inspection |
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#inspection) | Inspection |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Crane Asset](../../resource/equipment-model/equipment.md) | receives | Inspection | 1:M | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| Inspection | contains | [Inspection Finding](inspection-finding.md) | 1:M | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| [Production Output](../../production/production-run/production-output.md) | receives | Inspection | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| Inspection | contains | [Inspection Result](inspection-result.md) | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| Inspection | evaluates | [Material Lot](../../resource/inventory-item/material-lot.md) | M:1 | [manufacturing](../../../../industry-patterns/manufacturing.md) |

## Lifecycle

- **Planned → In Progress**: the inspector starts; the sample is drawn.
- **In Progress → Results Recorded**: every mandatory characteristic or checklist item has a result or a finding.
- **Results Recorded → Accepted, Rejected, or Accepted with Concession**: the authorized inspector or quality engineer records the decision. Terminal.
- **Planned → Cancelled**: the thing to be inspected no longer exists (the receipt is reversed, the order cancelled), with a reason. Terminal.

## Operations

- create
- record-result
- decide
- cancel

## Integrity rules

1. A decision is refused until every mandatory characteristic or checklist item of the plan version has a result or a finding.
2. A Rejected decision requires at least one failed result or open finding; an Accepted decision is refused while a critical characteristic has failed or a finding of blocking severity is open.
3. Accepted with Concession requires an approved concession or deviation reference; without it the decision is Rejected.
4. The inspector must hold the qualification the inspection type requires on the inspection date.
5. A decision is not changed. Re-inspection after rework or a disputed result is a new Inspection that references the first.
