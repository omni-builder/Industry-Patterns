---
type: entity
title: "Activation Test"
---

# Activation Test

Subject: [Service Provisioning and Networks](../README.md). ABE: [Service Activation](README.md).

## Definition and detail

A controlled test demonstrating that a Service or Resource meets release criteria: line test, throughput test, call test, end-to-end circuit test.

Logical attributes: Test Identifier; Test Type; Blocking Indicator; Test Status; Executed At; Service or Resource; Expected Result; Actual Result; Evidence; Executed By; Waived By; Waiver Reason.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#activation-test) | Activation Test |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Service Activation](service-activation.md) | is evidenced by | Activation Test | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |

## Integrity rules

1. A test result is Passed only when the actual result meets the expected result stated for the test type; a waiver records who waived it and why, and only blocking tests can be waived.
