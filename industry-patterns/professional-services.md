---
type: industry-pattern
title: "Professional Services"
description: "Client engagements, staffing and time, work in progress, billing and revenue for firms selling their people's time."
---

# Professional Services

Everything needed to elicit the requirements of this kind of business is on this page: its capabilities, and for each one its entities, lifecycles, rules, use cases, and the questions to ask with their defaults. The linked canonical concepts give attribute-level detail when a concept needs it; nothing here requires opening them.

## When to use

The business sells expert work by the hour, by the deliverable, or by the period: consultancies, IT services firms, engineering and architecture practices, accounting and audit firms, law firms, agencies. The pattern covers contracting engagements and statements of work, staffing projects, recording and approving time and expenses, billing on time and materials, fixed fee, milestones, caps, and retainers, managing write-downs and realization, recognizing revenue, and controlling budgets, utilization, and backlog.

Selection signals: client engagement, statement of work, project delivery, billable hours, timesheets, rate cards, resource planning, utilization, work in progress, matter management, retainers, and revenue recognition on services contracts.

## How the business works

**Client → Service Agreement (MSA) → Engagement (SOW) → Project or Matter → Staffing Request → Project Assignment → Time Entry and Expense → Approval → Billing Event → Invoice → Payment; Revenue Recognition and Budget Control throughout; Change Order at any point**

A firm signs a master Service Agreement with a Client and, under it, one Engagement per statement of work. The Engagement fixes the contract type (time and materials, capped time and materials, fixed fee, milestone, or retainer), the rate card and negotiated rates, the billing schedule, the expense policy, and the revenue recognition method. It authorizes one or more Projects (in a law firm, Matters), each with a baseline budget of hours and fees by phase and role.

Project managers raise Staffing Requests. Resource managers book Professionals soft while work is pipeline and hard once it is won, within each person's capacity and skills. Professionals record time and expenses weekly. Project managers approve the lines for their projects, and approval fixes each entry's bill and cost rates. Approved, unbilled billable value is work in progress. At each billing date it becomes Billing Events and Invoice Lines as the contract type says, with write-downs approved and realization reported. Revenue is recognized by the Engagement's method each period (as performed, by the input method against the estimate at completion, by accepted milestones, or evenly), and the difference from billing is a contract asset or contract liability. Change Orders amend scope, fee, cap, rates, or dates, creating new Engagement versions and budget baselines.

## Levels

Choose one level for the application. Each capability and entity below is marked with the level it enters at; a higher level includes the lower ones. A relationship, lifecycle, rule, or event that names an entity applies from the level at which that entity enters.

| Level | Use for | In short |
|---|---|---|
| **Simple** | A small firm's time-and-billing application, or a prototype | One legal entity, time and materials billing, one approval step. Clients, engagements, projects and tasks, professionals, time and expenses, billing rates, invoices, and payments. |
| **Standard** | The default: a professional-services automation application | Adds multiple contract types, budgets, staffing, approvals, and billing review: client contacts and accounts, service agreements and statements of work, rate cards, billing milestones, change orders, project budgets, staffing requests and assignments, skills, deliverables, billing events, write-downs, receivables, and expense reports. |
| **Enterprise** | Multi-practice, multi-entity, or regulated firms: global consultancies, law firms, audit firms | Adds matters, the work effort hierarchy, service offerings, performance obligations, contract balances, and most of the concepts under [Concepts applications typically add](#concepts-applications-typically-add). |

## Roles

| Role | What they do |
|---|---|
| Client | Organization or person the firm works for and bills. |
| Client Contact | Person at the Client in a stated capacity: sponsor, invoice recipient, deliverable approver, Change Order signatory. |
| Engagement Partner | Professional accountable for the Engagement's commercial result: signs it, approves budgets, Change Orders, and write-downs above threshold, and owns collection. |
| Engagement Manager or Project Manager | Professional who runs delivery: budget and forecast, staffing requests, approval of the project's time and expenses, billing review. |
| Resource Manager | Books Professionals onto Staffing Requests within capacity and skills. |
| Professional | Consultant, lawyer, accountant, engineer, or subcontractor who records time and expenses. |
| Project Accountant or Billing Specialist | Prepares bills, applies retainers, and runs revenue recognition each period. |
| Controller | Approves the period's revenue, estimates, and contract asset and liability balances. |

A person may hold several of these roles, but never approves their own time, expenses, or write-downs.

## Capabilities

| Capability | Level | What the business does | Main entities |
|---|---|---|---|
| [Clients and Engagements](#clients-and-engagements) | Simple | Keeps who the clients are and contracts each piece of work with them | Client, Engagement |
| [Rates and Billing Terms](#rates-and-billing-terms) | Simple | Sets the bill rates and the fee milestones an engagement is billed by | Rate Card, Billing Rate |
| [Projects and Delivery](#projects-and-delivery) | Simple | Organizes the contracted work into projects, tasks, and deliverables the client accepts | Project, Deliverable |
| [Staffing](#staffing) | Simple | Keeps the professionals and books them onto projects within capacity and skills | Professional, Staffing Request, Project Assignment |
| [Time and Expense](#time-and-expense) | Simple | Records and approves the time and expenses of the work | Timesheet, Time Entry, Expense |
| [Billing and Collection](#billing-and-collection) | Simple | Turns approved work into invoices as the contract type says, and collects payment | Invoice, Billing Event |
| [Budget and Progress Control](#budget-and-progress-control) | Standard | Baselines each project's hours, fees, and cost, and compares them with actuals and the estimate to complete | Project Budget |
| [Change Orders](#change-orders) | Standard | Amends an engagement's scope, fee, cap, rates, or dates by a signed change | Change Order |
| [Revenue Recognition](#revenue-recognition) | Enterprise | Recognizes revenue by the engagement's method each period and states the contract asset or liability | Performance Obligation, Contract Balance |

Business functions each capability answers to, from the [function list](../business-functions/functions.md), are named under it. The main entities are a judgement of what a user starts from in that capability.

### Clients and Engagements

Keeps the clients and the firm's continuing relationship with them, and contracts the work: a master agreement, and under it one Engagement per piece of work. The Engagement fixes the contract type and the revenue method, so most of this industry's rules refer to it.

Business functions: Manage Prospects; Manage Sales Opportunities; Prepare Proposals and Quotations; Manage Contracts and Agreements.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Client | Simple | The organization or person the firm works for; credit status, billing address, and tax status come from the Client, and in a law firm the conflicts check runs against the Client and its related parties before any matter opens. | [Customer](../model/subjects/party/party/customer.md) |
| Client Contact | Standard | A person at the Client in a stated capacity (sponsor, invoice recipient, deliverable approver); the Engagement names which contacts may accept Deliverables and sign Change Orders. | [Party Role](../model/subjects/party/party/party-role.md) |
| Client Account | Standard | The firm's continuing relationship with the Client across Engagements, owned by a relationship partner; it is where negotiated rate cards and credit limits usually sit. | [Customer Account](../model/subjects/party/customer-account/customer-account.md) |
| Service Agreement | Standard | The master services agreement: liability, confidentiality, payment terms, and default rates that every Engagement under it inherits unless the Engagement overrides them. | [Agreement](../model/subjects/agreement/agreement/agreement.md) |
| Engagement | Simple | The contract for one piece of work; its contract type decides how time becomes billing, and its revenue method how work becomes revenue, so both are fixed at contracting. | [Engagement](../model/subjects/agreement/agreement/engagement.md) |
| Statement of Work | Standard | The document the Client signs for an Engagement under the master agreement; firms that use SOWs keep one Engagement per SOW, so each SOW has its own fee, cap, and billing schedule. | [Engagement](../model/subjects/agreement/agreement/engagement.md) |
| Service Offering | Enterprise | A packaged service the firm sells (an assessment, an implementation, an audit) with standard scope, staffing model, and price; Engagements sold from it start from its template budget and rates. | [Service Offering](../model/subjects/product/offering/service-offering.md) |

Relationships: a Client has Client Contacts (1:M) and sponsors Engagements (1:M). A Service Agreement governs Engagements (1:M). A Professional manages Engagements (1:M).

Lifecycles:

- Engagement: Proposed → Contracted → Active → Completed → Closed. Exceptions: Lost or Withdrawn; Suspended; new version on each Change Order.

Rules:

- No billable time or expense before the Engagement is signed, except under an approved at-risk start.
- An Engagement closes only with zero unbilled work in progress, no pending approvals, zero retainer balance, and revenue equal to billing.

Events: Engagement Proposed, Contracted, Activated, Suspended, Resumed, Completed, or Closed. At-Risk Start Approved.

Use cases: [Set Up Engagement](../model/subjects/agreement/use-cases/set-up-engagement.md). Candidates: Close Engagement.

Questions:

1. Which contract types are used: time and materials, capped time and materials, fixed fee, milestone, retainer, or a mix? **Default:** time and materials plus fixed fee with milestones, set per Engagement — capped time and materials and retainers are common enough that the Contract Type should allow them from the start.
2. Can time be recorded before the Engagement is signed? **Default:** only under an at-risk start approved by the Engagement Partner, held unbilled until signing and reviewed after 30 days.
3. Are multiple currencies, taxes, or legal entities required? **Default:** one billing currency per Engagement with cost in each Professional's home currency; time by a Professional of another legal entity is charged between entities at an agreed transfer rate.

### Rates and Billing Terms

Sets what the work is billed at: the rate cards and the rates on them, with their overrides, and the milestones by which a fixed fee becomes billable.

Business functions: Manage Contracts and Agreements.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Rate Card | Standard | Bill rates by role and level (sometimes by named person), by currency and effective date; a Client's negotiated rate card overrides the firm's standard one, and the Engagement and the assignment can override both. | [Price List](../model/subjects/product/offering/price-list.md) |
| Billing Rate | Simple | One hourly or daily rate on a rate card, Engagement, or assignment; the rate that applies is fixed on each Time Entry when it is approved. | [Price](../model/subjects/product/offering/price.md) |
| Billing Milestone | Standard | An amount of a fixed fee billable when a condition is met, usually the Client's acceptance of a Deliverable or a date; the milestones add up to the fee. | [Agreement Term](../model/subjects/agreement/agreement/agreement-term.md) |

Relationships: an Engagement uses at most one Rate Card (M:0..1), which contains Billing Rates (1:M). A Billing Rate prices Project Assignments (1:M) and Invoice Lines (1:M). An Engagement has Billing Milestones (1:M), each depending on at most one Deliverable (M:0..1).

Rules:

- Bill rate precedence: assignment rate, then the Engagement's role rate, then the Client's rate card, then the standard rate card, in effect on the work date and fixed at approval.

Questions:

1. At which levels are billing rates set and overridden? **Default:** standard rate card by role and level, overridden by the Client's negotiated rate card, then by the Engagement's rate for a role, then by an assignment-specific rate — the rate is fixed on each Time Entry at approval.

### Projects and Delivery

Organizes the work an Engagement authorizes into delivery units with their tasks, and tracks the deliverables the Client accepts. In a law firm the delivery unit is the Matter.

Business functions: Define Work Scope and Outcomes; Manage Projects.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Project | Simple | The delivery unit under an Engagement, with its own manager, budget, tasks, and team; time is recorded against its open tasks, and an Engagement may authorize several projects, one per phase or workstream. | [Project](../model/subjects/work/project/project.md) |
| Matter | Enterprise | The law firm's equivalent of a project: opened only after a conflicts check, led by a responsible attorney, and billed under the matter's fee arrangement, often with standard task and activity codes the client requires. | [Project](../model/subjects/work/project/project.md) |
| Task | Simple | The unit of work time is recorded against; tasks carry the billable indicator and estimated hours, and closing a task stops time against it. | [Work Effort](../model/subjects/work/work-effort/work-effort.md) |
| Work Effort | Enterprise | The phase and task hierarchy of a large Project; budgets and percent complete roll up through it. | [Work Effort](../model/subjects/work/work-effort/work-effort.md) |
| Deliverable | Standard | A report, design, system, or filing the Client accepts; acceptance (or deemed acceptance after the acceptance period) is what makes a milestone billable. | [Deliverable](../model/subjects/work/project/deliverable.md) |

Relationships: an Engagement authorizes Projects (1:M). A Project contains Tasks (1:M) and produces Deliverables (1:M). A Deliverable receives Approvals (1:M).

Lifecycles:

- Project or Matter: Proposed → Approved → Active → Completed → Closed. Exceptions: On Hold; Cancelled. A Project's delivery status and its Engagement's commercial status are separate dimensions.
- Deliverable: Planned → In Progress → Submitted → Accepted. Exceptions: Rejected (rework); Deemed Accepted; Cancelled.

Rules:

- Deliverables are accepted only by authorized Client Parties; deemed acceptance only where the contract provides it.

Events: Project Approved, Activated, Put on Hold, Completed, or Closed. Deliverable Submitted, Accepted, Rejected, or Deemed Accepted.

Candidate use cases: Accept Deliverable; Open Matter with Conflicts Check.

Questions:

1. Does the organization distinguish engagement, project, matter, and work effort? **Default:** Engagement (the contract) authorizes one or more Projects (the delivery units), each broken into phases and tasks; law firms use Matter in place of Project — collapse Engagement and Project only when every contract is one project for life.
2. Are deliverables formally tracked and accepted? **Default:** yes for fixed-fee and milestone Engagements (acceptance drives billing), with deemed acceptance after 10 business days where the contract allows it; optional for pure time and materials.

### Staffing

Keeps the professionals who do the work and what they are skilled in, and books them onto projects: soft while work is pipeline, hard once it is won.

Business functions: Assign and Coordinate Work; Plan and Schedule Activities; Manage Skills and Qualifications.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Professional | Simple | The consultant, lawyer, accountant, or engineer who does the work, with a role, level, cost rate, standard hours, and utilization target; subcontractors are Professionals engaged through a supplier. | [Worker](../model/subjects/workforce/worker/worker.md) |
| Skill | Standard | The expertise a Staffing Request requires and a Professional holds; certifications that a client or regulator requires are checked through Qualifications before booking. | [Skill](../model/subjects/workforce/worker/skill.md) |
| Staffing Request | Standard | A project manager's request for a role, level, skills, and hours over dates; resource managers fill it with soft bookings while work is pipeline and hard bookings once it is won. | [Staffing Request](../model/subjects/workforce/staffing-request/staffing-request.md) |
| Project Assignment | Standard | The booking of a Professional on a Project for hours and dates, soft or hard, with an optional assignment-specific bill rate; only hard bookings commit capacity and allow time entry. | [Assignment](../model/subjects/work/work-effort/assignment.md) |

Relationships: a Project raises Staffing Requests (1:M). A Staffing Request requires Skills (M:M) and is filled by Project Assignments (1:M). A Project has Project Assignments (1:M), and a Professional participates through Project Assignments (1:M).

Lifecycles:

- Staffing Request: Draft → Open → Soft-Booked → Filled. Exceptions: Partially Filled; Cancelled; Expired.

Rules:

- Hard bookings stay within capacity and require won work and the required skills.

Events: Staffing Request Opened, Soft-Booked, Hard-Booked, Released, or Cancelled.

Use cases: [Staff Project](../model/subjects/workforce/use-cases/staff-project.md).

Questions:

1. Are skills, resource plans, capacity, and utilization required? **Default:** yes from Standard: Staffing Requests filled by soft and hard bookings, capacity from standard hours less holidays and approved absence, utilization as billable hours ÷ available hours against each Professional's target.
2. Are subcontractors used? **Default:** yes, as Professionals engaged through a Supplier: their time is billed like an employee's, their cost comes from the Supplier's invoice, and their hours are capped by the purchase commitment.

### Time and Expense

Records the hours and costs of the work, week by week, and has them approved by each project's approver. Approval fixes each entry's rates and starts its billing status.

Business functions: Manage Costs and Expenses.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Time Entry | Simple | Hours by day against a Project and Task, with a narrative the Client will read; approval fixes its rates and starts its billing status (unbilled, billed, on hold, written off). | [Time Entry](../model/subjects/workforce/time-entry/time-entry.md) |
| Timesheet | Simple | The Professional's week, submitted by a due date and approved line by line by each project's approver; late or incomplete timesheets delay billing and distort utilization. | [Timesheet](../model/subjects/workforce/time-entry/timesheet.md) |
| Expense | Simple | Travel, meals, and other costs incurred on a Project; whether it is billable, at what markup, under what cap, and with what receipt is decided by the Engagement's expense policy, while reimbursement to the Professional is decided separately. | [Expense](../model/subjects/finance/invoice/expense.md) |
| Approval | Standard | The recorded acceptance of a Timesheet line, an Expense, a write-down, a budget, or a Deliverable; nobody approves their own time or expenses. | [Approval](../model/subjects/case/decision/approval.md) |

Relationships: a Professional submits Timesheets (1:M), each containing Time Entries (1:M). A Professional records Time Entries (1:M); a Project receives Time Entries (1:M); a Task is supported by Time Entries (1:M). A Project incurs Expenses (1:M), and a Professional submits Expenses (1:M). A Timesheet receives Approvals (1:M), and an Expense receives Approvals (1:M).

Lifecycles:

- Timesheet: Open → Submitted → Approved → Locked. Exceptions: Rejected; Recalled.
- Time Entry (approval): Draft → Submitted → Approved. Exceptions: Rejected; Reversed. Approval status and billing status of time are separate dimensions; the billing status is under [Billing and Collection](#billing-and-collection).

Rules:

- Time only against an Active Project and open Task, by a hard-booked Professional.
- Approved time is never edited; corrections are reversals, and billed time is credited before it moves.
- Timesheets are weekly, due after the period, complete where required, approved line by line, never self-approved.
- Expenses are billed only as the Engagement's expense policy allows, with receipts above the threshold.

Events: Time Recorded. Timesheet Submitted, Approved, Rejected, Late, or Locked. Time Reversed or Transferred. Expense Submitted, Approved, or Rejected.

Use cases: [Submit and Approve Timesheet](../model/subjects/workforce/use-cases/submit-and-approve-timesheet.md). Candidates: Submit and Approve Expense Report.

Questions:

1. Which records require approval, by whom, and in what sequence? **Default:** time lines by the project's manager; expenses by the project's manager and, for reimbursement, the Professional's line manager; write-downs above 10% of an invoice's standard value by the Engagement Partner; budgets and Change Orders by the Engagement Partner — nobody approves their own entries.
2. Is the timesheet weekly, and must it be complete? **Default:** weekly, due the first business day after the week, complete to the Professional's standard hours including absence and non-billable time — complete timesheets are what utilization and payroll for hourly staff depend on.
3. Must a Professional be booked on a Project to record time on it? **Default:** yes, a hard booking covering the work date — open time entry is allowed only on internal or small support Projects that are flagged for it.
4. How are expenses billed? **Default:** billable at cost when the Engagement's expense policy allows the type, with any markup and client caps the policy states, receipts required above 75 in the Engagement currency; reimbursement to the Professional is approved separately from billing.

### Billing and Collection

Turns approved time, billable expenses, installments, milestones, and retainer periods into invoices as the Engagement's contract type says, records what was written down or up, and collects and applies the Client's payments.

Business functions: Bill and Invoice; Collect and Disburse Payments.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Billing Event | Standard | A billable item produced from approved time, a billable expense, an installment, a milestone, or a retainer period; Invoice Lines bill Billing Events, so every line can be traced to its source. | [Charge](../model/subjects/finance/invoice/charge.md) |
| Write-down or Write-up | Standard | The difference between the standard value of work and what is billed, recorded with its reason and approver; it is what realization measures. | [Adjustment](../model/subjects/finance/invoice/adjustment.md) |
| Invoice | Simple | The bill sent to the Client for a period or milestone; one invoice may cover several Projects of an Engagement, and an advance retainer is applied on it first. | [Invoice](../model/subjects/finance/invoice/invoice.md) |
| Invoice Line | Simple | One billed amount (hours by Professional or role, a milestone, an expense group) with the detail the Client requires to approve payment. | [Invoice Line](../model/subjects/finance/invoice/invoice-line.md) |
| Payment | Simple | The Client's payment, often covering several invoices or arriving as a retainer before work; it is applied to invoices through allocations. | [Payment](../model/subjects/finance/payment/payment.md) |
| Receivable | Standard | What the Client owes on issued invoices; the Engagement Partner is usually accountable for collecting it, and an overdue receivable can suspend the Engagement. | [Receivable](../model/subjects/accounting/ledger-account/receivable.md) |

Relationships: a Time Entry, an Expense, and a Billing Milestone each produce at most one Billing Event (1:0..1). Write-downs or Write-ups adjust one Billing Event (M:1). A Client receives Invoices (1:M). A Project is billed by Invoices (M:M). An Invoice contains Invoice Lines (1:M), and an Invoice Line bills Billing Events (1:M). An Invoice is settled by Payments (M:M through Payment Allocation).

Lifecycles:

- Time Entry (billing): Unbilled → Billed. Exceptions: On Hold; Written Off; Non-billable.
- Invoice and Payment: as defined on their canonical concept pages.

Rules:

- Billing follows the contract type: time and materials, capped, fixed fee, milestone, or retainer.
- Write-downs above threshold need the Engagement Partner's approval, and standard value is kept for realization.

Events: Milestone Became Billable; Cap Threshold Reached. Bill Drafted, Reviewed, Written Down, or Issued; Retainer Drawn Down. Payment Received and Applied; Receivable Overdue.

Use cases: [Bill Engagement](../model/subjects/agreement/use-cases/bill-engagement.md). Candidates: Collect Overdue Receivable.

Questions:

1. How are retainers handled? **Default:** an advance retainer is held as a contract liability and drawn down by each invoice, with any balance applied to the final invoice or refunded; a periodic retainer bills a fixed fee for an hours allowance and bills overage at rate.
2. Are write-downs and realization tracked? **Default:** yes — keep standard value and billed value on every entry, record each write-down or write-up as an Adjustment with reason and approver, and report realization by Engagement, Professional, and partner.

### Budget and Progress Control

Baselines each project's hours, fees, and cost, and compares budget with actual and with the estimate to complete. For fixed fee the budget is also the basis of revenue.

Business functions: Manage Projects; Monitor Work Progress; Manage Costs and Expenses.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Project Budget | Standard | Hours, fees, and cost by phase and role, versioned as baselines; budget versus actual versus estimate to complete is the project manager's main control and, for fixed fee, the basis of revenue. | [Project Budget](../model/subjects/work/project/project-budget.md) |

Relationships: a Project has Project Budgets (1:M).

Lifecycles:

- Project Budget: Draft → Submitted → Approved (baseline) → Superseded. Exceptions: Rejected.

Rules:

- One approved budget baseline per Project; revisions that change what was sold need a Change Order; estimates to complete are refreshed monthly.

Events: Budget Approved, Revised, or Reforecast; Overrun Escalated.

Candidate use cases: Reforecast Project.

Questions:

1. Are budgets controlled in hours, fees, or both? **Default:** both, by phase and role — fees for the commercial view, hours for staffing and the input method.
2. How often is the estimate to complete refreshed? **Default:** monthly for every Active Project, before revenue is recognized; an estimate at completion more than 10% over baseline cost is escalated.

### Change Orders

Amends what was contracted. A signed Change Order is the only way to change an Engagement's commercial terms, and each one creates a new Engagement version.

Business functions: Manage Contracts and Agreements; Define Work Scope and Outcomes.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Change Order | Standard | The signed amendment to an Engagement's scope, fee, cap, rates, or dates; it is the only way to bill beyond the agreed fee or cap, and each one creates a new Engagement version. | [Change Request](../model/subjects/request/order/change-request.md) |

Relationships: an Engagement is amended by Change Orders (1:M).

Lifecycles:

- Change Order: Requested → Approved → Applied. Exceptions: Declined; Withdrawn.

Rules:

- Commercial terms change only through a Change Order creating a new Engagement version.

Events: Engagement Amended.

Use cases: [Process Change Order](../model/subjects/agreement/use-cases/process-change-order.md).

### Revenue Recognition

Recognizes revenue each period by the Engagement's method, and states per Engagement the difference from billing as a contract asset or contract liability. The method is fixed on the Engagement at contracting; the entities below enter at Enterprise.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Performance Obligation | Enterprise | A distinct promise in an Engagement for revenue recognition under ASC 606 or IFRS 15. Most Engagements have one, earning revenue by the Engagement's method; an Engagement that bundles distinct services (an implementation plus a year of support, say) has one per promise, each with its share of the contract value and its own progress measure. | [Performance Obligation](../model/subjects/accounting/performance-obligation/performance-obligation.md) |
| Contract Balance | Enterprise | The Engagement's contract asset (revenue earned but not yet billed, typical of fixed-fee work ahead of its milestones) or contract liability (advance retainers and billing ahead of work), stated per Engagement at each period end and approved by the Controller. | [Contract Balance](../model/subjects/accounting/performance-obligation/contract-balance.md) |

Relationships: an Engagement contains one or more Performance Obligations (1:1..M) and has Contract Balances (1:M).

Rules:

- Revenue is recognized by the Engagement's method, expected losses at once, and the difference from billing reported as a contract asset or liability.

Events: Revenue Recognized; Expected Loss Recognized.

Use cases: [Recognize Engagement Revenue](../model/subjects/agreement/use-cases/recognize-engagement-revenue.md).

Questions:

1. How is revenue recognized? **Default:** time and materials as performed at billable value; fixed fee over time by the input method (cost incurred ÷ estimated total cost at completion), with an expected loss recognized in full as soon as it is foreseen; retainers for availability evenly over the period — and contract asset or liability reported per Engagement.
2. Is backlog reported? **Default:** yes — contract value (including approved Change Orders) not yet recognized, by Engagement and practice.

## First slice

The use cases for the main path from contract to cash and revenue:

1. Set Up Engagement ([Clients and Engagements](#clients-and-engagements))
2. Staff Project ([Staffing](#staffing))
3. Submit and Approve Timesheet ([Time and Expense](#time-and-expense))
4. Bill Engagement ([Billing and Collection](#billing-and-collection))
5. Recognize Engagement Revenue ([Revenue Recognition](#revenue-recognition))
6. Process Change Order ([Change Orders](#change-orders))

## Anti-patterns

- **Project as Everything.** Collapsing engagement, agreement, work, billing, and delivery into Project; the contract type, rate card, and revenue method belong to the Engagement, which may authorize several projects.
- **User Equals Professional.** Confusing authentication identity with the business role and resource.
- **Invoice Directly from Project.** Omitting Billing Events and Invoice Lines and therefore losing the reason and composition of a charge.
- **Recalculating Rates on Billed Time.** Repricing approved or billed time from today's rate card; the rate applied at approval is kept, and rate changes apply from their effective date through a Change Order.
- **Editing Approved Time.** Changing hours or moving time after approval instead of reversing and re-recording; it breaks billing, payroll, and audit.
- **Billing Equals Revenue.** Recognizing revenue only when invoiced; fixed-fee and retainer engagements earn revenue by performance, and the difference from billing is a contract asset or liability.
- **Retainer as Revenue.** Booking an advance retainer as revenue when received; it is a liability until drawn down by work.
- **One Booking State.** Treating a staffing booking as simply "assigned"; soft and hard bookings mean different things for capacity, pipeline, and time entry.
- **Write-downs Without Standard Value.** Billing at the negotiated amount without keeping what the work was worth at standard rates, so realization cannot be measured.

## Concepts applications typically add

Not in the canonical model: specific to this kind of business, or nothing an application could not define itself. An application adds them in its own Specs, usually specializing the canonical concept named. Expense Report enters at Standard; the others at Enterprise.

| Concept | Capability | What it is | Specializes |
|---|---|---|---|
| Practice Area | Clients and Engagements | Service line, department, or specialty that owns Engagements, groups Professionals, and provides Service Offerings. | [Organization Unit](../model/subjects/party/party/organization-unit.md) |
| Resource Plan | Staffing | A forecast of staffing demand and capacity by role, practice, and month, built from Staffing Requests and bookings. | [Demand](../model/subjects/scheduling/demand/demand.md) |
| Expense Report | Time and Expense | A Professional's claim grouping Expenses for approval and reimbursement, with receipts. | [Request](../model/subjects/request/request/request.md) |
| Intercompany Charge | Billing and Collection | The charge from a Professional's employing legal entity to the entity that owns the Project, at the agreed transfer rate. | [Charge](../model/subjects/finance/invoice/charge.md) |
| Client Trust Account | Billing and Collection | Client money a law firm holds for a matter (advance fees, settlement funds), kept apart from the firm's own and drawn only for that client. | [Account](../model/subjects/accounts/financial-agreement/account.md) |
| Conflict Check | Projects and Delivery | The search of a prospective client and its related parties against the firm's existing clients and matters before a matter opens, with its clearance. | [Decision](../model/subjects/case/decision/decision.md) |
| Billing Code Set | Time and Expense | The task and activity codes a client requires on time entries (for legal work, commonly the UTBMS codes). | [Classification Scheme](../model/subjects/classification/classification/classification-scheme.md) |
