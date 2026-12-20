---
type: entity
title: "Engagement"
---

# Engagement

Subject: [Agreements and Entitlements](../README.md). ABE: [Agreement](README.md).

Specializes: [Agreement](agreement.md). Inherit its meaning; apply the refinements below in this context.

Also known as: Statement of Work (Professional Services); Engagement Letter (Accounting and Legal); Contract (Professional Services).

## Definition and detail

A contract with a Client, usually under a master [Service Agreement](agreement.md), that states the professional work to be delivered, how it is priced and billed, and how revenue on it is earned. It authorizes one or more [Projects](../../work/project/project.md) (or legal matters) and is the unit against which billing, write-downs, revenue, and realization are measured.

Logical attributes: Engagement Identifier; Engagement Number; Engagement Name; Client; Service Agreement; Contracting Legal Entity; Engagement Partner (accountable for the commercial result); Engagement Manager; Contract Type; Contract Value; Not-to-Exceed Amount; Retainer Amount; Retainer Period; Rate Card; Currency; Billing Frequency; Payment Terms; Expense Policy; Revenue Recognition Method; Client Purchase Order; Acceptance Authorities (the Client Parties who may accept Deliverables); Signed Date; Start Date; End Date; Engagement Status; Version.

Derived measures: Billed to Date; Revenue Recognized to Date; Unbilled Work in Progress (approved billable time and expenses not yet invoiced or written off, at bill value); Contract Asset (revenue recognized in excess of billing); Contract Liability (billing or retainer received in excess of revenue recognized); Backlog (contract value not yet recognized); Realization (billed value ÷ standard value of the work).

The Contract Type decides how billing is produced:

- **Time and materials**: approved billable hours × the applicable bill rate, plus billable expenses.
- **Capped time and materials (not to exceed)**: as time and materials, but billing stops at the Not-to-Exceed Amount.
- **Fixed fee**: the agreed fee, billed on a schedule of installments or [Billing Milestones](agreement-term.md), whatever the hours.
- **Milestone**: amounts billed when stated milestones are met, usually the Client's acceptance of a [Deliverable](../../work/project/deliverable.md).
- **Retainer**: either an advance the Client pays and that later invoices draw down, or a periodic fee for availability up to an allowance of hours, with hours over the allowance billed at rate.

### In industries

- **Statement of Work** (Professional Services): The SOW under a master services agreement; each SOW is one Engagement, with its own scope, fee, rate card, and billing schedule.
- **Engagement Letter** (Accounting and Legal): The letter a firm and client sign for an audit, tax, advisory, or legal mandate; for a law firm it authorizes one or more matters and states the fee arrangement and any advance on fees.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/professional-services.md](../../../../industry-patterns/professional-services.md#engagement) | Engagement |
| [industry-patterns/professional-services.md](../../../../industry-patterns/professional-services.md#statement-of-work) | Statement of Work |
| ASC 606 and IFRS 15 | Contract with a customer; Performance obligation; Contract asset; Contract liability |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Client](../../party/party/customer.md) | sponsors | Engagement | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| [Service Agreement](agreement.md) | governs | Engagement | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| [Professional](../../workforce/worker/worker.md) | manages | Engagement | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| Engagement | authorizes | [Project](../../work/project/project.md) | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| Engagement | uses | [Rate Card](../../product/offering/price-list.md) | M:0..1 | [professional-services](../../../../industry-patterns/professional-services.md) |
| Engagement | has | [Billing Milestone](agreement-term.md) | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| Engagement | is amended by | [Change Order](../../request/order/change-request.md) | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |

## Lifecycle

- **Proposed → Contracted**: the Client signs the statement of work or engagement letter (or gives written authorization the firm accepts in its place).
- **Proposed → Lost or Withdrawn**: the Client declines or the firm withdraws; terminal.
- **Contracted → Active**: the first Project is opened for work.
- **Active → Suspended → Active**: work and billing are paused (a credit hold, a dispute, a Client request) and later resumed.
- **Active → Completed**: all work is delivered; no further time is accepted, but billing and revenue may still be finalized.
- **Completed → Closed**: the final invoice is issued, unbilled work in progress is zero, any retainer balance is applied or refunded, and revenue is fully recognized; terminal.

An approved [Change Order](../../request/order/change-request.md) creates a new version of the Engagement without changing its status.

## Operations

- propose
- contract
- activate
- amend
- suspend
- resume
- determine-bill-rate
- bill
- draw-down-retainer
- recognize-revenue
- complete
- close

## Integrity rules

1. No billable time or expense is accepted on an Engagement before it is Contracted, unless the Engagement Partner approves an at-risk start with an expected signing date. Time recorded at risk stays unbilled until signing, and the at-risk start is reviewed when unsigned 30 days after it began.
2. The bill rate for a Time Entry is determined in this order of precedence, using the rate in effect on the work date: a rate set on the Professional's [Project Assignment](../../work/work-effort/assignment.md); the Engagement's rate for the Professional's role and level; the Client's negotiated [Rate Card](../../product/offering/price-list.md); the firm's standard Rate Card. The rate applied and its source are kept on the Time Entry when it is approved and are not recalculated later, except by a Change Order that states a rate change and its effective date.
3. A capped time-and-materials Engagement never bills beyond its Not-to-Exceed Amount. Time beyond the cap is still recorded and approved; its billable value is held, then written down or billed under a Change Order. The Engagement Manager is warned when 80% of the cap is billed or in unbilled work in progress.
4. A fixed-fee Engagement bills only its schedule of installments and milestones; the installment and milestone amounts add up to the fee, and overruns in hours do not increase billing without a Change Order.
5. A milestone amount becomes billable only when its condition is met: the named Deliverable is accepted (or deemed accepted under the Engagement's terms), or the stated date is reached.
6. An advance retainer received is a contract liability, not revenue. Each invoice applies the retainer balance first; the balance never goes below zero, and billing beyond it is invoiced normally. Any balance left when the Engagement closes is applied to the final invoice or refunded, as the terms state.
7. Under a periodic retainer, the fee covers hours up to the period's allowance; hours above it are billed at the applicable rate, and unused hours expire or roll over only if the terms say so.
8. An expense is billable only if the Engagement's Expense Policy allows its type, at cost plus any stated markup and within any Client cap (for example a nightly hotel limit); an expense above the receipt threshold (by default 75 in the Engagement currency) is billable only with its receipt.
9. A write-down at billing of more than 10% of an invoice's standard value, or the write-off of a whole entry, requires the Engagement Partner's approval and a reason. Write-downs and write-ups are recorded as [Adjustments](../../finance/invoice/adjustment.md) against the standard value, which is kept, so that realization can be reported.
10. The Revenue Recognition Method is set when the Engagement is contracted: for time and materials, revenue as the work is performed at its billable value; for fixed fee, over time by the input method (cost or hours incurred to date ÷ estimated total at completion); for milestones that transfer distinct value to the Client, by the output method; for a periodic retainer that keeps the firm available, evenly over the period. A change of method needs a Change Order or a documented change in estimate.
11. When the estimated total cost at completion of a fixed-fee Engagement exceeds its fee, the whole expected loss is recognized at once, in the period it becomes expected.
12. Revenue recognized and amounts billed are compared per Engagement each period: an excess of revenue is a contract asset, an excess of billing (including retainer received) a contract liability.
13. An Engagement is Closed only when unbilled work in progress is zero, no time or expense awaits approval, the retainer balance is zero, and revenue recognized equals the amount billed.
14. Scope, fee, cap, rates, and dates change only through an approved Change Order, each creating a new version effective from its stated date. Amounts already billed are not repriced, unless the Change Order says so, and then only through an Adjustment.
