---
type: entity
title: "Collection Case"
---

# Collection Case

Subject: [Billing and Payments](../README.md). ABE: [Collection Case](README.md).

Specializes: [Case](../../case/case/case.md). Inherit its meaning; apply the refinements below in this context.

Also known as: Dunning Treatment (Telecommunications).

## Definition and detail

The pursuit of an overdue balance owed by one debtor account, from the first missed due date until the balance is paid, arranged, referred to a collection agency, or written off. It follows a [Dunning Plan](dunning-plan.md) step by step and records every step applied, every notice sent, and every decision to hold, skip, or lift a step.

Logical attributes: Collection Case Identifier; Debtor Account (a [Billing Account](../invoice/billing-account.md), loan or other receivable account); Dunning Plan and version; Opened Date; Oldest Unpaid Due Date; Overdue Balance; Disputed Amount; Arranged Amount; Collectable Balance; Current Step; Next Step and Date; Hold Reason; Protected Customer Indicator; Collector; Agency Referral Date; Referred Amount; Resolution (paid, arranged, referred, written off, cancelled); Closed Date.

Collectable Balance = overdue balance − amounts under an open [Dispute](../../case/case/dispute.md) − amounts covered by an active [Payment Arrangement](payment-arrangement.md).

### In industries

- **Dunning Treatment** (Telecommunications): the collection path of an overdue consumer or business billing account: reminder, outgoing barring (calls and data restricted, emergency and incoming calls kept), full suspension with numbers and resources kept, then termination of the services and referral to a collection agency. Steps that restrict service act on the account's [Service Instances](../../network/service-instance/service-instance.md); a payment that clears the collectable balance lifts them the same day. A prepaid line has no dunning: its service stops when its [Allowance or Bucket](../../agreement/agreement/allowance-or-bucket.md) balance is exhausted. Attributes: Billing Account; Credit Class; Segment; Lines Restricted; Barring Applied At; Suspension Applied At; Termination Date.
- **Patient balance collection** (Health Care): patient-responsibility balances on a Patient Account are pursued by a statement cycle (commonly statements at 0, 30, 60 and 90 days) before referral to an agency, and only after the patient was screened for financial assistance. Under the US 501(r) rules a tax-exempt hospital takes no extraordinary collection action (credit reporting, lawsuits) before 120 days after the first post-discharge statement and 30 days' written notice; amounts still under appeal with a Payer are not collectable from the patient.
- **Delinquency collection** (Financial Services): a past-due [Loan](../../accounts/credit-facility/loan.md) is worked in delinquency buckets (1–29, 30–59, 60–89, 90+ days past due), with late fees under the agreement and charge-off by the loan's own rules (US retail credit: 120 days past due for closed-end, 180 days for open-end); the Loan keeps its delinquency status, the Collection Case the actions taken and promises made.
- **Premium collection** (Insurance): an unpaid installment on a policy's [Billing Account](../invoice/billing-account.md) leads to a notice of cancellation for non-payment after the grace period, with the minimum notice days the jurisdiction sets; payment before the cancellation date keeps the policy in force, and payment after it may reinstate it only on the insurer's terms.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#dunning-treatment) | Dunning Treatment |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Dunning Treatment | pursues | [Billing Account](../invoice/billing-account.md) | M:1 | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| Dunning Treatment | follows | [Dunning Plan](dunning-plan.md) | M:1 | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| Dunning Treatment | may agree | [Payment Arrangement](payment-arrangement.md) | 1:0..M | [telecommunications](../../../../industry-patterns/telecommunications.md) |

## Lifecycle

- **Open → In Treatment**: the collectable balance is still above the plan's tolerance on the first step's day; the first step is applied.
- **In Treatment → On Hold → In Treatment**: steps pause while a Payment Arrangement is kept, while the whole balance is disputed, while a protected-customer review is pending, or during a moratorium on disconnection; treatment resumes at the step reached.
- **Open, In Treatment or On Hold → Resolved**: payments, credits, or upheld disputes bring the collectable balance below the tolerance; restrictions the case applied are lifted.
- **In Treatment → Referred**: after the last internal step the balance is passed to a collection agency or to legal recovery.
- **Resolved or Referred → Closed**: the outcome is final: paid, recovered by the agency, or written off. Terminal.
- **Open → Cancelled**: the case was opened in error (a payment made before the due date was still in transit). Terminal; nothing it did stands.

## Operations

- open
- apply-step
- hold
- release-hold
- skip-step
- resolve
- refer-to-agency
- close
- cancel

## Integrity rules

1. Only the collectable balance is pursued: no notice, fee, restriction, or referral is based on an amount under an open Dispute or covered by a Payment Arrangement that is being kept. A case is not opened, and an open case is resolved, when the collectable balance is below the plan's tolerance.
2. A debtor account has at most one open Collection Case; a new overdue invoice joins the open case instead of starting another.
3. Steps are applied in the Dunning Plan's order, never before their day (counted from the oldest unpaid due date), and only after the notice the plan or regulation requires has been sent; a step that restricts or ends a service names the notice that announced it.
4. Skipping or delaying a step, and every step against a protected customer (medical need, vulnerability, a disconnection moratorium), needs a collector's or supervisor's approval with a recorded reason and contact attempt; a step forbidden by a moratorium is held, not applied late without review.
5. A restriction applied by the case is lifted only by the case: when the collectable balance falls below tolerance, every restriction is lifted no later than the end of the same business day.
6. Referral to an agency, and write-off, come only after the plan's last internal step; the referred amount is recorded, and payments received afterwards are still allocated to the account and reported to the agency.
7. Every step, notice, hold, and decision is kept with its date, actor, and reason; none is edited or deleted.
