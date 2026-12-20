---
type: entity
title: "Deliverable"
---

# Deliverable

Subject: [Work and Projects](../README.md). ABE: [Project](README.md).

## Definition and detail

A work product that a project or engagement commits to deliver to a customer or other recipient, subject to acceptance.

Logical attributes: Deliverable Identifier; Deliverable Name; Deliverable Type; Deliverable Status; Version; Due Date; Submitted Date; Acceptance Period; Accepted By; Acceptance Date; Rejection Reasons.

### In industries

- **Deliverable** (Professional Services): A report, design, system, filing, or other work product delivered to the Client under a Project and accepted by a Client Party named on the Engagement; its acceptance often makes a [Billing Milestone](../../agreement/agreement/agreement-term.md) billable and, for output-method engagements, earns revenue.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/professional-services.md](../../../../industry-patterns/professional-services.md#deliverable) | Deliverable |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Project](project.md) | produces | Deliverable | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| Deliverable | receives | [Approval](../../case/decision/approval.md) | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| [Billing Milestone](../../agreement/agreement/agreement-term.md) | depends on | Deliverable | M:0..1 | [professional-services](../../../../industry-patterns/professional-services.md) |

## Lifecycle

- **Planned → In Progress → Submitted**: the work product is prepared and submitted to the recipient for acceptance.
- **Submitted → Accepted**: an authorized recipient accepts it.
- **Submitted → Rejected → In Progress**: the recipient rejects it with reasons; a revised version is resubmitted.
- **Submitted → Deemed Accepted**: the acceptance period passes with no rejection, where the agreement provides for it.
- **Planned or In Progress → Cancelled**: removed from scope by a change to the agreement.

Accepted, Deemed Accepted, and Cancelled are terminal.

## Operations

- submit
- accept
- reject
- deem-accepted
- cancel

## Integrity rules

1. A Deliverable is accepted only by a Party the agreement names as having acceptance authority; acceptance by anyone else is recorded as a comment, not as acceptance.
2. A rejection states its reasons against the agreed acceptance criteria; a rejection without reasons is not recorded as a rejection.
3. Deemed acceptance applies only when the agreement provides an acceptance period (by default 10 business days from submission) and no rejection was received within it.
4. Each resubmission is a new version; the acceptance date is that of the version accepted.
5. Cancelling a Deliverable requires the change to the agreement that removes it from scope.
