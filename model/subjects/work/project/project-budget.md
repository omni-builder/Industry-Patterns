---
type: entity
title: "Project Budget"
---

# Project Budget

Subject: [Work and Projects](../README.md). ABE: [Project](README.md).

## Definition and detail

The approved plan of what a [Project](project.md) is expected to consume and earn (hours, cost, revenue or fee, and expenses, by phase, task, or role) against which actual results and the forecast to completion are measured. Each revision is a new version; the approved one in force is the baseline.

Logical attributes: Project Budget Identifier; Project; Budget Type (baseline, revision, forecast); Version; Budget Status; Currency; Planned Hours; Planned Cost; Planned Revenue or Fee; Planned Expenses; Budget Lines (by phase or task, role or resource, and cost type); Approved By; Approved At; Change Reference.

Derived measures, recalculated as actuals arrive: Actual to Date; Estimate to Complete (the forecast of what remains); Estimate at Completion (actual to date plus estimate to complete); Variance at Completion (budget minus estimate at completion); Percent Complete (actual cost ÷ estimate at completion, for cost-based progress).

### In industries

- **Project Budget** (Professional Services): The hours and fees sold to the Client, by role and phase, with the cost of delivering them; budget versus actual versus estimate to complete is the project manager's main control, and on fixed-fee engagements the estimate at completion drives revenue recognized and any expected loss.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/professional-services.md](../../../../industry-patterns/professional-services.md#project-budget) | Project Budget |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Project](project.md) | has | Project Budget | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |

## Lifecycle

- **Draft → Submitted → Approved**: the project manager prepares it and the sponsor (for client work, the engagement partner) approves it as the baseline.
- **Submitted → Rejected → Draft**: returned for rework.
- **Approved → Superseded**: a revision is approved and becomes the baseline; the superseded version stays on record.

Forecasts (estimate to complete) are refreshed without replacing the baseline.

## Operations

- draft
- submit
- approve
- revise
- reforecast

## Integrity rules

1. A Project has exactly one approved baseline at a time; approving a revision supersedes the previous baseline, which is kept.
2. The budget lines add up to the budget's totals for hours, cost, revenue or fee, and expenses.
3. For client work, a revision that changes the hours or fee sold to the Client is approved only with the approved Change Order to the Engagement that authorizes it; internal re-planning within the sold totals needs no Change Order.
4. The estimate to complete is refreshed at least monthly for an Active Project (by default at each month end) and is never negative; estimate at completion equals actual to date plus estimate to complete.
5. When the estimate at completion of cost exceeds the baseline cost by more than 10% (by default), the overrun is escalated to the sponsor with the reforecast.
