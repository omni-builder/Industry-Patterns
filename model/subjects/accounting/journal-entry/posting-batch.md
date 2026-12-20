---
type: entity
title: "Posting Batch"
---

# Posting Batch

Subject: [Accounting](../README.md). ABE: [Journal Entry](README.md).

## Definition and detail

A controlled group of [Journal Entries](journal-entry.md) submitted and posted together, with control totals that prove nothing was lost or added on the way.

Logical attributes: Posting Batch Identifier; Batch Type; Batch Status; Source; Business Date; Created Time; Posted Time; Entry Count; Debit Total; Credit Total; Currency or Currency Set; Rejected Entry Count; Suspense Amount.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#posting-batch) | Posting Batch |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Posting Batch | contains | [Journal Entry](journal-entry.md) | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |

## Lifecycle

- **Open → Submitted**: the source closes the batch and declares its control totals.
- **Submitted → Posted**: every entry passes validation and the posted totals equal the control totals.
- **Submitted → Posted with Exceptions**: entries that fail validation are rejected or posted to a suspense Ledger Account, as the batch type allows; the batch stays open for exceptions until they are cleared.
- **Submitted → Rejected**: the control totals do not match; nothing in the batch posts.

Posted and Rejected are terminal.

## Operations

- submit
- post
- reject

## Integrity rules

1. A batch posts only if its entry count, debit total, and credit total, per currency, equal the control totals the source declared; otherwise the whole batch is rejected.
2. A batch belongs to one business date; entries for another business date are refused.
3. An entry posted to suspense records why; suspense items are cleared to their correct Ledger Account within the period the institution sets (for example five business days), and older items are reported by age.
4. A batch is posted once: resubmitting the same source batch reference is refused as a duplicate.
