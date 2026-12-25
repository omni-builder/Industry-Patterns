---
type: industry-pattern
title: "Professional Services"
description: "Client engagements, staffing and time, work in progress, billing and revenue for firms selling their people's time."
---

# Professional Services Pattern

Domain: [Professional Services](../domains/function-matrix.md#professional-services): the business functions to discover first ([all functions](../business-functions/functions.md)).

## Intent

Model organizations that sell expert work by the hour, by the deliverable, or by the period: consultancies, IT services firms, engineering and architecture practices, accounting and audit firms, law firms, agencies. The pattern covers contracting engagements and statements of work, staffing projects, recording and approving time and expenses, billing on time and materials, fixed fee, milestones, caps, and retainers, managing write-downs and realization, recognizing revenue, and controlling budgets, utilization, and backlog.

MDE selection signals include client engagement, statement of work, project delivery, billable hours, timesheets, rate cards, resource planning, utilization, work in progress, matter management, retainers, and revenue recognition on services contracts.

## Business overview

**Client → Service Agreement (MSA) → Engagement (SOW) → Project or Matter → Staffing Request → Project Assignment → Time Entry and Expense → Approval → Billing Event → Invoice → Payment; Revenue Recognition and Budget Control throughout; Change Order at any point**

A firm signs a master Service Agreement with a Client and, under it, one Engagement per statement of work. The Engagement fixes the contract type (time and materials, capped time and materials, fixed fee, milestone, or retainer), the rate card and negotiated rates, the billing schedule, the expense policy, and the revenue recognition method. It authorizes one or more Projects (in a law firm, Matters), each with a baseline budget of hours and fees by phase and role.

Project managers raise Staffing Requests; resource managers book Professionals soft while work is pipeline and hard once it is won, within each person's capacity and skills. Professionals record time and expenses weekly; project managers approve the lines for their projects, and approval fixes each entry's bill and cost rates. Approved, unbilled billable value is work in progress. At each billing date it becomes Billing Events and Invoice Lines as the contract type says, with write-downs approved and realization reported. Revenue is recognized by the Engagement's method each period (as performed, by the input method against the estimate at completion, by accepted milestones, or evenly), and the difference from billing is a contract asset or contract liability. Change Orders amend scope, fee, cap, rates, or dates, creating new Engagement versions and budget baselines.

## Pattern variants

### Simple

Use for a small firm's time-and-billing application or a prototype: one legal entity, time and materials billing, one approval step.

Core concepts: Client; Professional; Engagement; Project; Task; Time Entry; Timesheet; Expense; Billing Rate; Invoice; Invoice Line; Payment.

### Standard

Use as the default for a professional-services automation application: multiple contract types, budgets, staffing, approvals, and billing review.

Adds: Client Contact; Client Account; Service Agreement; Statement of Work; Rate Card; Billing Milestone; Change Order; Project Budget; Project Assignment; Staffing Request; Skill; Deliverable; Approval; Billing Event; Write-down or Write-up; Receivable; Expense Report.

### Enterprise

Use for multi-practice, multi-entity, or regulated firms: global consultancies, law firms, audit firms.

Adds: Matter; Work Effort; Service Offering; Practice Area; Resource Plan; Performance Obligation; Contract Balance; Intercompany Charge; Client Trust Account; Conflict Check; Billing Code Set.

## Actors and roles

See [canonical actors and roles](behavior/professional-services.md#actors-and-roles).

## Detailed logical model

The concept sections below are grouped by the business question they answer: who the client is and what was contracted; how the work is planned and staffed; how time and expenses are captured; and how work becomes billing and revenue. Each links its canonical concept and says how a professional-services firm uses it.

## Clients and contracts

### Client

Canonical concept: [Customer](../model/subjects/party/party/customer.md) (as Client).

The organization or person the firm works for; credit status, billing address, and tax status come from the Client, and in a law firm the conflicts check runs against the Client and its related parties before any matter opens.

### Client Contact

Canonical concept: [Party Role](../model/subjects/party/party/party-role.md) (as Client Contact).

A person at the Client in a stated capacity (sponsor, invoice recipient, deliverable approver); the Engagement names which contacts may accept Deliverables and sign Change Orders.

### Client Account

Canonical concept: [Customer Account](../model/subjects/party/customer-account/customer-account.md) (as Client Account).

The firm's continuing relationship with the Client across Engagements, owned by a relationship partner; it is where negotiated rate cards and credit limits usually sit.

### Service Agreement

Canonical concept: [Agreement](../model/subjects/agreement/agreement/agreement.md) (as Service Agreement).

The master services agreement: liability, confidentiality, payment terms, and default rates that every Engagement under it inherits unless the Engagement overrides them.

### Engagement

Canonical concept: [Engagement](../model/subjects/agreement/agreement/engagement.md).

The contract for one piece of work; its contract type decides how time becomes billing, and its revenue method how work becomes revenue, so both are fixed at contracting.

### Statement of Work

Canonical concept: [Engagement](../model/subjects/agreement/agreement/engagement.md) (as Statement of Work).

The document the Client signs for an Engagement under the master agreement; firms that use SOWs keep one Engagement per SOW, so each SOW has its own fee, cap, and billing schedule.

### Change Order

Canonical concept: [Change Request](../model/subjects/request/order/change-request.md) (as Change Order).

The signed amendment to an Engagement's scope, fee, cap, rates, or dates; it is the only way to bill beyond the agreed fee or cap, and each one creates a new Engagement version.

### Rate Card

Canonical concept: [Price List](../model/subjects/product/offering/price-list.md) (as Rate Card).

Bill rates by role and level (sometimes by named person), by currency and effective date; a Client's negotiated rate card overrides the firm's standard one, and the Engagement and the assignment can override both.

### Billing Rate

Canonical concept: [Price](../model/subjects/product/offering/price.md) (as Billing Rate).

One hourly or daily rate on a rate card, Engagement, or assignment; the rate that applies is fixed on each Time Entry when it is approved.

### Billing Milestone

Canonical concept: [Agreement Term](../model/subjects/agreement/agreement/agreement-term.md) (as Billing Milestone).

An amount of a fixed fee billable when a condition is met, usually the Client's acceptance of a Deliverable or a date; the milestones add up to the fee.

### Service Offering

Canonical concept: [Service Offering](../model/subjects/product/offering/service-offering.md).

A packaged service the firm sells (an assessment, an implementation, an audit) with standard scope, staffing model, and price; Engagements sold from it start from its template budget and rates.

## Delivery and staffing

### Project

Canonical concept: [Project](../model/subjects/work/project/project.md).

The delivery unit under an Engagement, with its own manager, budget, tasks, and team; time is recorded against its open tasks, and an Engagement may authorize several projects, one per phase or workstream.

### Matter

Canonical concept: [Project](../model/subjects/work/project/project.md) (as Matter).

The law firm's equivalent of a project: opened only after a conflicts check, led by a responsible attorney, and billed under the matter's fee arrangement, often with standard task and activity codes the client requires.

### Task

Canonical concept: [Work Effort](../model/subjects/work/work-effort/work-effort.md) (as Task).

The unit of work time is recorded against; tasks carry the billable indicator and estimated hours, and closing a task stops time against it.

### Work Effort

Canonical concept: [Work Effort](../model/subjects/work/work-effort/work-effort.md).

The phase and task hierarchy of a large Project; budgets and percent complete roll up through it.

### Deliverable

Canonical concept: [Deliverable](../model/subjects/work/project/deliverable.md).

A report, design, system, or filing the Client accepts; acceptance (or deemed acceptance after the acceptance period) is what makes a milestone billable.

### Project Budget

Canonical concept: [Project Budget](../model/subjects/work/project/project-budget.md).

Hours, fees, and cost by phase and role, versioned as baselines; budget versus actual versus estimate to complete is the project manager's main control and, for fixed fee, the basis of revenue.

### Professional

Canonical concept: [Worker](../model/subjects/workforce/worker/worker.md) (as Professional).

The consultant, lawyer, accountant, or engineer who does the work, with a role, level, cost rate, standard hours, and utilization target; subcontractors are Professionals engaged through a supplier.

### Skill

Canonical concept: [Skill](../model/subjects/workforce/worker/skill.md).

The expertise a Staffing Request requires and a Professional holds; certifications that a client or regulator requires are checked through Qualifications before booking.

### Staffing Request

Canonical concept: [Staffing Request](../model/subjects/workforce/staffing-request/staffing-request.md).

A project manager's request for a role, level, skills, and hours over dates; resource managers fill it with soft bookings while work is pipeline and hard bookings once it is won.

### Project Assignment

Canonical concept: [Assignment](../model/subjects/work/work-effort/assignment.md) (as Project Assignment).

The booking of a Professional on a Project for hours and dates, soft or hard, with an optional assignment-specific bill rate; only hard bookings commit capacity and allow time entry.

## Time and expense

### Time Entry

Canonical concept: [Time Entry](../model/subjects/workforce/time-entry/time-entry.md).

Hours by day against a Project and Task, with a narrative the Client will read; approval fixes its rates and starts its billing status (unbilled, billed, on hold, written off).

### Timesheet

Canonical concept: [Timesheet](../model/subjects/workforce/time-entry/timesheet.md).

The Professional's week, submitted by a due date and approved line by line by each project's approver; late or incomplete timesheets delay billing and distort utilization.

### Expense

Canonical concept: [Expense](../model/subjects/finance/invoice/expense.md).

Travel, meals, and other costs incurred on a Project; whether it is billable, at what markup, under what cap, and with what receipt is decided by the Engagement's expense policy, while reimbursement to the Professional is decided separately.

### Approval

Canonical concept: [Approval](../model/subjects/case/decision/approval.md).

The recorded acceptance of a Timesheet line, an Expense, a write-down, a budget, or a Deliverable; nobody approves their own time or expenses.

## Billing and revenue

### Billing Event

Canonical concept: [Charge](../model/subjects/finance/invoice/charge.md) (as Billing Event).

A billable item produced from approved time, a billable expense, an installment, a milestone, or a retainer period; Invoice Lines bill Billing Events, so every line can be traced to its source.

### Write-down or Write-up

Canonical concept: [Adjustment](../model/subjects/finance/invoice/adjustment.md) (as Write-down or Write-up).

The difference between the standard value of work and what is billed, recorded with its reason and approver; it is what realization measures.

### Invoice

Canonical concept: [Invoice](../model/subjects/finance/invoice/invoice.md).

The bill sent to the Client for a period or milestone; one invoice may cover several Projects of an Engagement, and an advance retainer is applied on it first.

### Invoice Line

Canonical concept: [Invoice Line](../model/subjects/finance/invoice/invoice-line.md).

One billed amount (hours by Professional or role, a milestone, an expense group) with the detail the Client requires to approve payment.

### Payment

Canonical concept: [Payment](../model/subjects/finance/payment/payment.md).

The Client's payment, often covering several invoices or arriving as a retainer before work; it is applied to invoices through allocations.

### Receivable

Canonical concept: [Receivable](../model/subjects/accounting/ledger-account/receivable.md).

What the Client owes on issued invoices; the Engagement Partner is usually accountable for collecting it, and an overdue receivable can suspend the Engagement.

### Performance Obligation

Canonical concept: [Performance Obligation](../model/subjects/accounting/performance-obligation/performance-obligation.md).

A distinct promise in an Engagement for revenue recognition under ASC 606 or IFRS 15. Most Engagements have one, earning revenue by the Engagement's method; an Engagement that bundles distinct services (an implementation plus a year of support, say) has one per promise, each with its share of the contract value and its own progress measure.

### Contract Balance

Canonical concept: [Contract Balance](../model/subjects/accounting/performance-obligation/contract-balance.md).

The Engagement's contract asset (revenue earned but not yet billed, typical of fixed-fee work ahead of its milestones) or contract liability (advance retainers and billing ahead of work), stated per Engagement at each period end and approved by the Controller.

## Relationship model

See [canonical relationship model](behavior/professional-services.md#relationship-model).

## Lifecycle models

See [canonical lifecycle models](behavior/professional-services.md#lifecycle-models).

## Business events

See [canonical business events](behavior/professional-services.md#business-events).

## Baseline business and integrity rules

See [canonical baseline business and integrity rules](behavior/professional-services.md#baseline-business-and-integrity-rules).

## Modeling questions

1. Does the organization distinguish engagement, project, matter, and work effort? **Default:** Engagement (the contract) authorizes one or more Projects (the delivery units), each broken into phases and tasks; law firms use Matter in place of Project — collapse Engagement and Project only when every contract is one project for life.
2. Which contract types are used: time and materials, capped time and materials, fixed fee, milestone, retainer, or a mix? **Default:** time and materials plus fixed fee with milestones, set per Engagement — capped time and materials and retainers are common enough that the Contract Type should allow them from the start.
3. At which levels are billing rates set and overridden? **Default:** standard rate card by role and level, overridden by the Client's negotiated rate card, then by the Engagement's rate for a role, then by an assignment-specific rate — the rate is fixed on each Time Entry at approval.
4. Which records require approval, by whom, and in what sequence? **Default:** time lines by the project's manager; expenses by the project's manager and, for reimbursement, the Professional's line manager; write-downs above 10% of an invoice's standard value by the Engagement Partner; budgets and Change Orders by the Engagement Partner — nobody approves their own entries.
5. Is the timesheet weekly, and must it be complete? **Default:** weekly, due the first business day after the week, complete to the Professional's standard hours including absence and non-billable time — complete timesheets are what utilization and payroll for hourly staff depend on.
6. Can time be recorded before the Engagement is signed? **Default:** only under an at-risk start approved by the Engagement Partner, held unbilled until signing and reviewed after 30 days.
7. Are deliverables formally tracked and accepted? **Default:** yes for fixed-fee and milestone Engagements (acceptance drives billing), with deemed acceptance after 10 business days where the contract allows it; optional for pure time and materials.
8. How are expenses billed? **Default:** billable at cost when the Engagement's expense policy allows the type, with any markup and client caps the policy states, receipts required above 75 in the Engagement currency; reimbursement to the Professional is approved separately from billing.
9. How are retainers handled? **Default:** an advance retainer is held as a contract liability and drawn down by each invoice, with any balance applied to the final invoice or refunded; a periodic retainer bills a fixed fee for an hours allowance and bills overage at rate.
10. Are write-downs and realization tracked? **Default:** yes — keep standard value and billed value on every entry, record each write-down or write-up as an Adjustment with reason and approver, and report realization by Engagement, Professional, and partner.
11. How is revenue recognized? **Default:** time and materials as performed at billable value; fixed fee over time by the input method (cost incurred ÷ estimated total cost at completion), with an expected loss recognized in full as soon as it is foreseen; retainers for availability evenly over the period — and contract asset or liability reported per Engagement.
12. How often is the estimate to complete refreshed? **Default:** monthly for every Active Project, before revenue is recognized; an estimate at completion more than 10% over baseline cost is escalated.
13. Are skills, resource plans, capacity, and utilization required? **Default:** yes from Standard: Staffing Requests filled by soft and hard bookings, capacity from standard hours less holidays and approved absence, utilization as billable hours ÷ available hours against each Professional's target.
14. Must a Professional be booked on a Project to record time on it? **Default:** yes, a hard booking covering the work date — open time entry is allowed only on internal or small support Projects that are flagged for it.
15. Are multiple currencies, taxes, or legal entities required? **Default:** one billing currency per Engagement with cost in each Professional's home currency; time by a Professional of another legal entity is charged between entities at an agreed transfer rate.
16. Are subcontractors used? **Default:** yes, as Professionals engaged through a Supplier: their time is billed like an employee's, their cost comes from the Supplier's invoice, and their hours are capped by the purchase commitment.
17. Are budgets controlled in hours, fees, or both? **Default:** both, by phase and role — fees for the commercial view, hours for staffing and the input method.
18. Is backlog reported? **Default:** yes — contract value (including approved Change Orders) not yet recognized, by Engagement and practice.

## Anti-patterns

- **Project as Everything** — collapsing engagement, agreement, work, billing, and delivery into Project; the contract type, rate card, and revenue method belong to the Engagement, which may authorize several projects.
- **User Equals Professional** — confusing authentication identity with the business role and resource.
- **Invoice Directly from Project** — omitting Billing Events and Invoice Lines and therefore losing the reason and composition of a charge.
- **Recalculating Rates on Billed Time** — repricing approved or billed time from today's rate card; the rate applied at approval is kept, and rate changes apply from their effective date through a Change Order.
- **Editing Approved Time** — changing hours or moving time after approval instead of reversing and re-recording; it breaks billing, payroll, and audit.
- **Billing Equals Revenue** — recognizing revenue only when invoiced; fixed-fee and retainer engagements earn revenue by performance, and the difference from billing is a contract asset or liability.
- **Retainer as Revenue** — booking an advance retainer as revenue when received; it is a liability until drawn down by work.
- **One Booking State** — treating a staffing booking as simply "assigned"; soft and hard bookings mean different things for capacity, pipeline, and time entry.
- **Write-downs Without Standard Value** — billing at the negotiated amount without keeping what the work was worth at standard rates, so realization cannot be measured.

## Candidate capabilities and use cases

Use cases for the main path from contract to cash and revenue:

1. [Set Up Engagement](../model/subjects/agreement/use-cases/set-up-engagement.md)
2. [Staff Project](../model/subjects/workforce/use-cases/staff-project.md)
3. [Submit and Approve Timesheet](../model/subjects/workforce/use-cases/submit-and-approve-timesheet.md)
4. [Bill Engagement](../model/subjects/agreement/use-cases/bill-engagement.md)
5. [Recognize Engagement Revenue](../model/subjects/agreement/use-cases/recognize-engagement-revenue.md)
6. [Process Change Order](../model/subjects/agreement/use-cases/process-change-order.md)

Candidate further use cases: Submit and Approve Expense Report, Accept Deliverable, Close Engagement, Reforecast Project, Collect Overdue Receivable, Open Matter with Conflicts Check.

## Canonical model bindings

This pattern selects and connects concepts in the [coherent model](../model/README.md). The sections below are views of those definitions. Follow the canonical business definitions for relationships, roles, lifecycles, events, and rules; use the variant guidance here to select the relevant detail.

| Source term | Canonical concept | Subject |
|---|---|---|
| Client | [Client](../model/subjects/party/party/customer.md) | [Parties and Roles](../model/subjects/party/README.md) |
| Client Contact | [Client Contact](../model/subjects/party/party/party-role.md) | [Parties and Roles](../model/subjects/party/README.md) |
| Client Account | [Client Account](../model/subjects/party/customer-account/customer-account.md) | [Parties and Roles](../model/subjects/party/README.md) |
| Service Agreement | [Service Agreement](../model/subjects/agreement/agreement/agreement.md) | [Agreements and Entitlements](../model/subjects/agreement/README.md) |
| Engagement | [Engagement](../model/subjects/agreement/agreement/engagement.md) | [Agreements and Entitlements](../model/subjects/agreement/README.md) |
| Statement of Work | [Statement of Work](../model/subjects/agreement/agreement/engagement.md) | [Agreements and Entitlements](../model/subjects/agreement/README.md) |
| Change Order | [Change Order](../model/subjects/request/order/change-request.md) | [Requests, Quotes, and Orders](../model/subjects/request/README.md) |
| Rate Card | [Rate Card](../model/subjects/product/offering/price-list.md) | [Products, Offerings, and Prices](../model/subjects/product/README.md) |
| Billing Rate | [Billing Rate](../model/subjects/product/offering/price.md) | [Products, Offerings, and Prices](../model/subjects/product/README.md) |
| Billing Milestone | [Billing Milestone](../model/subjects/agreement/agreement/agreement-term.md) | [Agreements and Entitlements](../model/subjects/agreement/README.md) |
| Service Offering | [Service Offering](../model/subjects/product/offering/service-offering.md) | [Products, Offerings, and Prices](../model/subjects/product/README.md) |
| Project | [Project](../model/subjects/work/project/project.md) | [Work and Projects](../model/subjects/work/README.md) |
| Matter | [Matter](../model/subjects/work/project/project.md) | [Work and Projects](../model/subjects/work/README.md) |
| Task | [Task](../model/subjects/work/work-effort/work-effort.md) | [Work and Projects](../model/subjects/work/README.md) |
| Work Effort | [Work Effort](../model/subjects/work/work-effort/work-effort.md) | [Work and Projects](../model/subjects/work/README.md) |
| Deliverable | [Deliverable](../model/subjects/work/project/deliverable.md) | [Work and Projects](../model/subjects/work/README.md) |
| Project Budget | [Project Budget](../model/subjects/work/project/project-budget.md) | [Work and Projects](../model/subjects/work/README.md) |
| Professional | [Professional](../model/subjects/workforce/worker/worker.md) | [Workforce](../model/subjects/workforce/README.md) |
| Skill | [Skill](../model/subjects/workforce/worker/skill.md) | [Workforce](../model/subjects/workforce/README.md) |
| Staffing Request | [Staffing Request](../model/subjects/workforce/staffing-request/staffing-request.md) | [Workforce](../model/subjects/workforce/README.md) |
| Project Assignment | [Project Assignment](../model/subjects/work/work-effort/assignment.md) | [Work and Projects](../model/subjects/work/README.md) |
| Time Entry | [Time Entry](../model/subjects/workforce/time-entry/time-entry.md) | [Workforce](../model/subjects/workforce/README.md) |
| Timesheet | [Timesheet](../model/subjects/workforce/time-entry/timesheet.md) | [Workforce](../model/subjects/workforce/README.md) |
| Expense | [Expense](../model/subjects/finance/invoice/expense.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Approval | [Approval](../model/subjects/case/decision/approval.md) | [Cases and Decisions](../model/subjects/case/README.md) |
| Billing Event | [Billing Event](../model/subjects/finance/invoice/charge.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Write-down or Write-up | [Write-down or Write-up](../model/subjects/finance/invoice/adjustment.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Invoice | [Invoice](../model/subjects/finance/invoice/invoice.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Invoice Line | [Invoice Line](../model/subjects/finance/invoice/invoice-line.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Payment | [Payment](../model/subjects/finance/payment/payment.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Receivable | [Receivable](../model/subjects/accounting/ledger-account/receivable.md) | [Accounting](../model/subjects/accounting/README.md) |
| Performance Obligation | [Performance Obligation](../model/subjects/accounting/performance-obligation/performance-obligation.md) | [Accounting](../model/subjects/accounting/README.md) |
| Contract Balance | [Contract Balance](../model/subjects/accounting/performance-obligation/contract-balance.md) | [Accounting](../model/subjects/accounting/README.md) |

## Concepts applications typically add

Not in the canonical model: specific to this kind of business, or nothing an application could not define itself. An application adds them in its own Specs, usually specializing the canonical concept named.

- **Practice Area**: service line, department, or specialty that owns Engagements, groups Professionals, and provides Service Offerings, specializing [Organization Unit](../model/subjects/party/party/organization-unit.md).
- **Resource Plan**: a forecast of staffing demand and capacity by role, practice, and month, built from Staffing Requests and bookings, specializing [Demand](../model/subjects/scheduling/demand/demand.md).
- **Expense Report**: a Professional's claim grouping Expenses for approval and reimbursement, with receipts, specializing [Request](../model/subjects/request/request/request.md).
- **Intercompany Charge**: the charge from a Professional's employing legal entity to the entity that owns the Project, at the agreed transfer rate, specializing [Charge](../model/subjects/finance/invoice/charge.md).
- **Client Trust Account**: client money a law firm holds for a matter (advance fees, settlement funds), kept apart from the firm's own and drawn only for that client, specializing [Account](../model/subjects/accounts/financial-agreement/account.md).
- **Conflict Check**: the search of a prospective client and its related parties against the firm's existing clients and matters before a matter opens, with its clearance, specializing [Decision](../model/subjects/case/decision/decision.md).
- **Billing Code Set**: the task and activity codes a client requires on time entries (for legal work, commonly the UTBMS codes), specializing [Classification Scheme](../model/subjects/classification/classification/classification-scheme.md).
