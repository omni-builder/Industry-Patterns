---
type: entity
title: "Production Run"
---

# Production Run

Subject: [Production](../README.md). ABE: [Production Run](README.md).

## Definition and detail

A bounded period of actual manufacturing work for an order, a batch, a shift, or a campaign of several orders on one line, under one setup. It groups the Operation Executions, material, and output of that period; in process industries it is the basis of the batch record.

Logical attributes: Run Identifier; Run Number; Run Type (order, batch, shift, campaign); Run Status; Manufacturing Orders; Work Center or Line; Setup or Changeover Reference; Start Time; End Time; Supervisor; Released By.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#production-run) | Production Run |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Manufacturing Order](../manufacturing-order/manufacturing-order.md) | has | Production Run | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |

## Lifecycle

- **Scheduled → In Progress**: the line is set up and the first execution starts.
- **In Progress → Completed**: the last execution ends.
- **Completed → Reviewed**: where a batch record is required, quality reviews the run's records and signs it off; output of the run cannot be released before this. Terminal.

## Operations

- start
- complete
- review

## Integrity rules

1. A run cannot start on a work center or machine that is out of service, or whose line clearance after the previous run has not been recorded where the Quality Plan requires it.
2. When a batch record is required, output of the run stays in quality-inspection status until the run is Reviewed, and review is refused while any execution in the run has an unresolved deviation or out-of-limit measurement.
