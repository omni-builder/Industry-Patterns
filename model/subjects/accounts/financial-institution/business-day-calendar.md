---
type: entity
title: "Business Day Calendar"
---

# Business Day Calendar

Subject: [Financial Accounts](../README.md). ABE: [Financial Institution](README.md).

Specializes: [Schedule](../../scheduling/appointment/schedule.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

The days, and the cut-off times within them, on which an institution, a currency's payment system, or a market processes business; every other day is a non-business day.

Logical attributes: Calendar Identifier; Calendar Scope (institution or unit, currency, payment system, market, jurisdiction); Business Weekdays; Holidays; Cut-off Times by Service; Time Zone; Version; Effective From; Effective Through.

The institution's **business date** is not the calendar date: it advances when end-of-day processing completes. Booking dates, value dates, due dates, settlement dates, and statement cut-offs are all business dates of a stated calendar.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#business-day-calendar) | Business Day Calendar |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Financial Institution](financial-institution.md) | maintains | Business Day Calendar | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |

## Lifecycle

- **Draft → Published**: the year's holidays and cut-off times are approved and published, usually before the year starts.
- **Published → Published (amended)**: a holiday declared later is added as a new version, effective for future dates only.
- **Published → Superseded**: the next period's calendar replaces it. Terminal.

## Operations

- publish
- amend
- adjust-date

## Integrity rules

1. A due, payment, or value date that falls on a non-business day is moved by the business-day convention the agreement states: *Following* (the next business day), *Modified Following* (the next business day, unless that is in the next month, then the previous business day), or *Preceding*. The default is Following for payments and Modified Following for interest-period end dates.
2. A cross-currency or interbank payment's value date is a business day in the settlement calendar of each currency and in the institution's own calendar.
3. An Instruction received after the cut-off time for its service, or on a non-business day, takes effect on the next business day; its received time is kept as received.
4. Interest accrues for calendar days, including non-business days, unless the product's day-count convention says otherwise; the calendar moves payment dates, not accrual days.
5. A holiday added after publication applies only to future dates; Instructions already scheduled for that date are moved by the convention, and customers are told of the new date.
