---
type: entity
title: "Price Rule"
---

# Price Rule

Subject: [Products, Offerings, and Prices](../README.md).

Also known as: Rating Rule (Telecommunications), Pricing Rule (Wholesale and Distribution).

## Definition and detail

A governed, condition-based rule that determines the price or charge amount for an Offering, a use, or an event: when its conditions hold, it gives the rate, unit, and calculation to apply. Conditions of sale that decide whether a price applies and what the buyer may later change or recover are an [Offering Condition](offering-condition.md).

Logical attributes: Price Rule Identifier; Rule Type; Version; Condition; Unit; Rate; Currency; Priority; Effective From; Effective Through.

### In industries

- **Pricing Rule** (Wholesale and Distribution): discounts and special prices by customer, customer group, territory, product, product category, or brand, with quantity or value breaks and validity dates; a margin floor (no sale below cost or below last purchase price without approval) is a rule of this kind. Attributes: Pricing Rule Identifier; Applies To (product, category, brand); Applies For (customer, group, territory); Minimum Quantity or Amount; Rate or Discount; Priority; Effective From; Effective Through.
- **Rating Rule** (Telecommunications): A rule converting usage, subscription, time, destination, quality, allowance, or event conditions into charge amounts. Attributes: Rating Rule Identifier; Rule Type; Version; Effective From; Effective Through; Unit; Rate; Currency; Condition; Priority.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#usage-and-rating) | Rating Rule |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Product Offering Price](price.md) | is calculated by | Rating Rule | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| Rating Rule | rates | [Usage Event](../../measurement/usage-record/usage-record.md) | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |

## Lifecycle

- **Draft → Active**: approved with its effective dates.
- **Active → Superseded**: a new version takes over from its Effective From date; the old version still rates events that occurred before that date. Terminal for new events.

## Operations

- approve
- rate
- supersede

## Integrity rules

1. An event is rated with the rule version effective at the event's start time, not at the time it is processed; a late event (received after the bill run for its period) is rated with the old version and billed on the next invoice.
2. Where conditions of several rules hold, the rule with the highest priority applies; two rules with the same priority whose conditions overlap are refused at approval.
3. Units are rounded as the rule states before the rate is applied (for example voice per started 60 seconds, or 60 seconds then per second; data per started 1 KB or 1 MB), and the rounded quantity is kept on the result.
4. Included allowances are consumed before any chargeable rate applies; the rated result records how much came from each allowance and how much was charged.
