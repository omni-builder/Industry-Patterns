---
type: entity
title: "Dunning Plan"
---

# Dunning Plan

Subject: [Billing and Payments](../README.md). ABE: [Collection Case](README.md).

## Definition and detail

The business's policy for pursuing overdue balances of one segment of debtor accounts: the ordered steps (reminder, late fee, final notice, service restriction, suspension, termination, referral), the day after the due date on which each applies, the notice each needs, and the balance below which nothing is pursued.

Logical attributes: Dunning Plan Identifier; Name; Version; Segment or Credit Class it applies to; Tolerance Amount; Currency; Status; Effective From; Effective Through; Steps (Sequence; Action Type; Day Offset; Minimum Collectable Balance; Notice Channel; Notice Period; Fee; Approval Required Indicator; Excluded for Protected Customers Indicator).

### In industries

- **Dunning Plan** (Telecommunications): by customer segment and credit class; a typical consumer plan is a reminder at 7 days past due, outgoing barring at 21 days, full suspension at 35 days, and disconnection with referral to collections at 60 days, each announced in advance; business accounts usually get a personal call before barring.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#dunning-plan) | Dunning Plan |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Dunning Treatment](collection-case.md) | follows | Dunning Plan | M:1 | [telecommunications](../../../../industry-patterns/telecommunications.md) |

## Lifecycle

- **Draft → Active**: credit and collections management approves the plan (and legal review confirms its notices and fees) for its segment and effective date.
- **Active → Superseded**: a new version takes effect; cases already open keep the version they started under unless the new one is less severe for the debtor. Terminal.
- **Active → Retired**: the segment no longer uses it; open cases finish under it. Terminal.

## Operations

- define
- activate
- supersede
- retire

## Integrity rules

1. Steps are strictly ordered by day offset; a step that restricts, suspends, or ends a service is preceded by a notice step at least its notice period earlier.
2. Exactly one Active plan version applies to a segment on any date.
3. A fee step charges only what the customer's agreement and the law allow (for example one late fee per missed due date, within any regulatory cap).
4. A plan that restricts essential services states the protections it keeps (emergency calls, medical-need customers, moratorium periods) and those steps are marked as excluded or approval-required.
