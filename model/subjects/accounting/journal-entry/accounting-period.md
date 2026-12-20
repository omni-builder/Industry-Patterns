---
type: entity
title: "Accounting Period"
---

# Accounting Period

Subject: [Accounting](../README.md). ABE: [Journal Entry](README.md).

## Definition and detail

A bounded period for which transactions are recorded, closed, and reported.

Logical attributes: Period Identifier; Period Name; Fiscal Year; Start Date; End Date; Period Status; Closed By; Closed Time; Reopened By; Reopen Reason.

### In industries

- **Accounting Period** (Financial Services): A month (or quarter) of the general ledger, closed after the daily business dates in it have all completed end-of-day processing; back-valued items arriving after close post to the open period with their original value date. Attributes: Business Date Range; Close Calendar; Revaluation Run Reference.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#accounting-period) | Accounting Period |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Journal Entry](journal-entry.md) | falls in | Accounting Period | M:1 | [financial-services](../../../../industry-patterns/financial-services.md) |

## Lifecycle

- **Future → Open**: the period starts; regular posting is allowed.
- **Open → Closing**: period-end processing begins (accruals, revaluation, reconciliations); only period-end and approved adjusting entries post.
- **Closing → Closed**: reconciliations are certified and the controller signs off; no entries post.
- **Closed → Open (reopened)**: only with the controller's approval and a recorded reason; reopening a period whose results were already reported also requires the reported figures to be restated.

## Operations

- open
- start-close
- close
- reopen

## Integrity rules

1. A [Journal Entry](journal-entry.md) is refused for a Closed period; only period-end and approved adjusting entries post while the period is Closing.
2. Periods of one ledger do not overlap and leave no gap; every accounting date falls in exactly one period.
3. A period closes only after every earlier period is closed and the period's required reconciliations are certified.
