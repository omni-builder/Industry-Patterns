---
type: entity
title: "Performance Obligation"
---

# Performance Obligation

Subject: [Accounting](../README.md). ABE: [Performance Obligation](README.md).

## Definition and detail

A distinct promise, in a contract with a customer, to transfer a good or service (or a series of substantially the same ones), to which part of the contract's transaction price is allocated and for which revenue is recognized when, or as, the promise is satisfied.

Logical attributes: Performance Obligation Identifier; Agreement; Description; Standalone Selling Price; Allocated Transaction Price; Variable Consideration Estimate; Satisfaction Pattern (over time or at a point in time); Progress Measure (output such as milestones or units delivered, or input such as hours or cost incurred); Percent Complete; Revenue Recognized to Date; Status; Satisfied Date.

These are the terms of the five-step revenue model of ASC 606 and IFRS 15: identify the contract, identify its performance obligations, determine the transaction price, allocate it to the obligations by relative standalone selling price, and recognize revenue as each obligation is satisfied. A rental, a subscription, a fixed-fee project, a device sold with a service plan, and a bank's account-service fees all follow it; interest and other financial-instrument income does not.

## Source terminology

| Source | Term |
|---|---|
| ASC 606; IFRS 15 | Performance obligation |
| [industry-patterns/professional-services.md](../../../../industry-patterns/professional-services.md#performance-obligation) | Performance Obligation |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Engagement](../../agreement/agreement/engagement.md) | contains | Performance Obligation | 1:1..M | [professional-services](../../../../industry-patterns/professional-services.md) |

## Lifecycle

- **Identified → In Progress**: the contract is approved and performance starts; for an obligation satisfied over time, revenue is recognized by its progress measure each period.
- **In Progress → Satisfied**: control of the last good or service passes to the customer; for a point-in-time obligation, revenue is recognized now. Terminal.
- **Identified or In Progress → Modified**: a contract modification changes its scope or price; it is accounted for as a separate contract, as a termination and new contract, or as a cumulative catch-up, as the modification's nature requires, and the obligation returns to In Progress.
- **Identified or In Progress → Cancelled**: the contract is terminated before performance is complete. Terminal.

## Operations

- identify
- allocate-price
- measure-progress
- recognize-revenue
- modify
- satisfy

## Integrity rules

1. The transaction price allocated to a contract's obligations adds up to the contract's transaction price; each allocation is in proportion to the obligations' standalone selling prices unless a discount or variable amount relates to one obligation only.
2. Variable consideration (rebates, penalties, usage-based fees) is included in the transaction price only to the extent that a significant reversal of recognized revenue is not probable; the estimate is updated each reporting period.
3. Revenue recognized to date never exceeds the allocated transaction price, and for an obligation satisfied over time it equals the allocated price times the progress measure.
4. Revenue is recognized on satisfaction, not on invoicing: billing ahead of satisfaction creates a contract liability, and satisfaction ahead of an unconditional right to bill creates a contract asset ([Contract Balance](contract-balance.md)).
5. Every recognition is a [Journal Entry](../journal-entry/journal-entry.md) in the [Accounting Period](../journal-entry/accounting-period.md) in which the progress occurred.
