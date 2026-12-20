---
type: entity
title: "Measurement"
---

# Measurement

Subject: [Measurement and Usage](../README.md). ABE: [Measure](README.md).

Also known as: Process Measurement (Manufacturing), Performance Measurement (Telecommunications).

## Definition and detail

An observed or calculated Measure for a subject, place, and period or point in time.

Logical attributes: Measurement Identifier; Measured Value; Measured At; Period Start; Period End; Source; Quality Status.

### In industries

- **Process Measurement** (Manufacturing): An observed value for an Operation, Product, machine, environment, or process parameter. Attributes: Measurement Identifier; Parameter; Observed At; Value; Unit; Method; Asset; Operator; Status; Source.
- **Outcome Measure Result** (Physical Therapy): a clinical result about a Patient, recorded as an [Observation](../../care/observation/observation.md); its instrument is a [Measure](measure.md).
- **Performance Measurement** (Telecommunications): A measured value concerning availability, latency, loss, throughput, signal, error, utilization, quality, or another service metric. Attributes: Measurement Identifier; Metric; Observed At; Interval; Value; Unit; Service or Resource; Threshold Status; Source.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/cross-industry.md](../../../../industry-patterns/cross-industry.md#measurement) | Measurement |
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#process-measurement) | Process Measurement |
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#performance-measurement) | Performance Measurement |

## Integrity rules

- A Measurement must identify its Measure, subject, time context, and source.

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Operation Execution](../../production/production-run/operation-execution.md) | records | Process Measurement | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
