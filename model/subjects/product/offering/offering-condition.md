---
type: entity
title: "Offering Condition"
---

# Offering Condition

Subject: [Products, Offerings, and Prices](../README.md). ABE: [Offering](README.md).

Also known as: Eligibility Rule (Telecommunications), Fare Rule or Rate Rule (Travel).

## Definition and detail

A stated condition attached to an Offering or Price that governs who may buy it and what the buyer may do after buying: eligibility, minimum or maximum duration, advance purchase, change, cancellation, refund, transfer, or another commercial constraint, with the result or penalty when the condition applies. Unlike a [Price Rule](price-rule.md), it does not calculate an amount; it decides whether the Offering or Price applies and on what terms.

Logical attributes: Condition Identifier; Condition Type; Condition Status; Condition; Result; Penalty; Effective From; Effective Through.

### In industries

- **Eligibility Rule** (Telecommunications): A condition deciding who may buy a Product Offering: customer segment, new or existing customer, existing product held (for a converged discount), credit class, location served, or maximum lines per account. It is checked when the Product Order is validated. Attributes: Rule Identifier; Rule Type; Condition; Result; Effective From; Effective Through.
- **Fare Rule or Rate Rule** (Travel): A condition of a Fare or Rate governing eligibility, changes, cancellation, refund, advance purchase, stay, occupancy, baggage, or another commercial constraint; the accepted conditions are kept on the Booking Item. Attributes: Rule Identifier; Rule Type; Rule Status; Condition; Result; Penalty; Effective From; Effective Through.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#fare-rule-or-rate-rule) | Fare Rule or Rate Rule |
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#eligibility-rule) | Eligibility Rule |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Fare Component](../../travel/booking/fare-component.md) | is governed by | Fare Rule or Rate Rule | M:M | [travel](../../../../industry-patterns/travel.md) |
