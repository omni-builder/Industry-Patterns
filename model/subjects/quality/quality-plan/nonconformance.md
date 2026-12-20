---
type: entity
title: "Nonconformance"
---

# Nonconformance

Subject: [Quality and Inspection](../README.md). ABE: [Quality Plan](README.md).

## Definition and detail

A recorded failure of material, output, a process, or equipment to meet a requirement, with the quantity affected, its containment, and the decision on what to do with what does not conform. One nonconformance may cover several lots or serial numbers, and one lot may have several nonconformances.

Logical attributes: Nonconformance Identifier; Type (supplier, in-process, final, customer return, audit); Status; Detected At; Detected By; Source (inspection, operation, customer complaint, field return); Requirement Not Met; Defect Code; Severity (critical, major, minor); Affected Lots or Serials; Quantity Nonconforming; Containment Actions; Disposition Lines (disposition, quantity, approved by); Concession Reference; Supplier; Cost of Nonconformance; Corrective Action Required.

The Disposition is the decision on what to do with the nonconforming item (use as is, rework, repair, scrap, return to supplier); carrying it out is recorded separately, for example as [Scrap and Rework](../../production/production-run/scrap-and-rework.md). Inspection, the conformance decision, the Nonconformance, its disposition, and the [Corrective Action](corrective-action.md) each have their own lifecycle; do not merge them into one record.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#nonconformance) | Nonconformance |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Nonconformance | concerns | [Material Lot](../../resource/inventory-item/material-lot.md) | M:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| Nonconformance | concerns | [Serialized Unit](../../resource/inventory-item/serialized-unit.md) | M:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| Nonconformance | concerns | [Production Output](../../production/production-run/production-output.md) | M:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| Nonconformance | concerns | [Operation Execution](../../production/production-run/operation-execution.md) | M:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| Nonconformance | concerns | [Machine Asset](../../resource/equipment-model/equipment.md) | M:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| Nonconformance | may require | [Corrective Action](corrective-action.md) | M:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |

## Lifecycle

- **Open → Contained**: the affected stock is on hold and suspect stock elsewhere (other locations, work in process, shipped units) has been identified.
- **Contained → Dispositioned**: the material review decides the disposition of every nonconforming unit or quantity.
- **Dispositioned → Disposition Completed**: scrap is posted, rework is done and re-inspected, returns to the supplier are shipped, use-as-is stock is released.
- **Disposition Completed → Closed**: the decision on corrective action is recorded. Terminal.
- **Open → Cancelled**: raised in error, with a reason; held stock is released. Terminal.

## Operations

- open
- contain
- disposition
- complete-disposition
- close
- cancel

## Integrity rules

1. When a nonconformance is opened, all affected stock goes on hold and cannot be issued, shipped, or consumed until its disposition is carried out.
2. The disposition quantities sum to the nonconforming quantity.
3. A use-as-is or repair disposition is a concession: it requires approval by quality and design engineering (the material review board) and, where the contract or the design authority requires, by the customer; without the approvals it is refused.
4. A return-to-supplier disposition creates a supplier return and a debit claim and counts in the supplier's quality rating.
5. Closure is refused until every disposition line is completed and the corrective-action decision is recorded. A Corrective Action is required for a critical nonconformance, a customer complaint, or the third nonconformance with the same part and defect code within 90 days.
