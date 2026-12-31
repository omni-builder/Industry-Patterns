---
type: entity
title: "Appeal"
---

# Appeal

Subject: [Health Care](../README.md).

Specializes: [Dispute](../../case/case/dispute.md). Inherit its meaning; apply the refinements below in this context.

Also known as: Appeal (Physical Therapy).

## Definition and detail

A formal request to a Payer to reconsider an adverse decision, either a [Claim Adjudication](claim-adjudication.md) or a [Prior Authorization](../../case/decision/prior-authorization.md) denial, filed at a defined appeal level by the Provider, the Patient, or an appointed representative within that level's deadline, with supporting evidence.

Logical attributes: Appeal Identifier; Appeal Level; Appellant (Provider; Patient; appointed representative); Representative Appointment reference; Contested Decision (Claim Adjudication or Prior Authorization); Contested Amount; Decision Received Date; Filing Deadline; Filed Date; Good-Cause Statement; Supporting Evidence; Decision Due Date; Decision; Decision Date; Decision Rationale; Previous-Level Appeal reference.

### In industries

- **Appeal** (Health Care): Medicare levels are redetermination by the contractor, reconsideration by a qualified independent contractor, hearing before an administrative law judge, Medicare Appeals Council review, and judicial review; commercial plans have one or two internal levels and then external review. A clinical appeal of a prior-authorization denial is often preceded by a peer-to-peer conversation recorded on the [Prior Authorization](../../case/decision/prior-authorization.md).
- **Appeal** (Physical Therapy): Most therapy appeals contest unit reductions, medical-necessity denials of continued care (where documentation of skilled need, including skilled maintenance therapy, is the evidence) and denials for late plan-of-care certification.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#remittance-denials-and-appeals) | Appeal |
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#claims-and-remittance) | Appeal |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Appeal | contests | [Adjudication](claim-adjudication.md) | M:0..1 | [health-care](../../../../industry-patterns/health-care.md) |
| Appeal | contests | [Authorization](../../case/decision/prior-authorization.md) | M:0..1 | [health-care](../../../../industry-patterns/health-care.md) |
| [Denial](claim-denial.md) | is pursued by | Appeal | 1:0..M | [health-care](../../../../industry-patterns/health-care.md) |

## Lifecycle

- **Draft → Filed**: the appeal, its evidence and, where needed, the representative appointment are sent to the Payer before the filing deadline.
- **Filed → Under Review**: the Payer acknowledges it.
- **Under Review → Decided**: overturned, partially overturned, or upheld; terminal for this level.
- **Filed or Under Review → Dismissed**: the Payer refuses it as late without good cause, incomplete, or filed by a party without standing; terminal.
- **Draft, Filed or Under Review → Withdrawn**: the appellant withdraws it, for example because the Payer reprocessed the claim; terminal.
- An upheld decision is pursued by a new Appeal at the next level, referencing this one.

## Operations

- draft
- file
- record-decision
- escalate
- withdraw

## Integrity rules

1. An appeal is filed within its level's deadline counted from receipt of the contested decision (Medicare: redetermination within 120 days; reconsideration within 180 days of the redetermination; hearing within 60 days of the reconsideration); after the deadline it is filed only with a good-cause statement.
2. Each level after the first references the decision of the previous level; a level cannot be skipped except where the program allows escalation because the Payer missed its own decision deadline.
3. An appellant other than the Provider that billed the claim, or other than the Patient, needs an appointment of representative on file before filing.
4. A clinical appeal (medical necessity or prior-authorization denial) carries the clinical documentation for the dates contested; an appeal of a coding or unit decision carries the documented times and the code rule relied on.
5. An overturned or partially overturned decision on a claim expects a new [Claim Adjudication](claim-adjudication.md); the related [Claim Denial](claim-denial.md) stays Resolution Pending until it is posted.
