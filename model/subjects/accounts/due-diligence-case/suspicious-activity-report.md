---
type: entity
title: "Suspicious Activity Report"
---

# Suspicious Activity Report

Subject: [Financial Accounts](../README.md). ABE: [Due Diligence Case](README.md).

## Definition and detail

A confidential report an institution files with its financial intelligence unit about activity it suspects may involve money laundering, terrorist financing, or another crime; many jurisdictions call it a suspicious transaction report.

Logical attributes: Report Identifier; Report Type (initial, continuing, amended); Filing Authority; Subjects; Activity Period Start; Activity Period End; Amount Involved; Activity Categories; Narrative; Prepared By; Approved By; Filed Date; Acknowledgment Reference; Prior Report.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#suspicious-activity-report) | Suspicious Activity Report |
| [BIAN 14.0.0](../../../../references/bian-14.0.0/README.md) service domain | Regulatory Reporting |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Financial Crime Case](financial-crime-case.md) | may produce | Suspicious Activity Report | 1:0..M | [financial-services](../../../../industry-patterns/financial-services.md) |

## Lifecycle

- **Draft → Approved**: the designated compliance officer approves the content and the decision to file.
- **Approved → Filed**: it is submitted to the authority by the deadline.
- **Filed → Acknowledged**: the authority confirms receipt. Terminal.
- **Acknowledged → Amended**: an error is found; an amended report references the original, which stays on record.

## Operations

- draft
- approve
- file
- amend

## Integrity rules

1. A report is filed by the deadline of its [Financial Crime Case](financial-crime-case.md) (rule 1).
2. Only the designated compliance officer (for example the money laundering reporting officer) or a delegate approves filing.
3. The report and its existence are confidential: access is limited to named roles, nothing is disclosed to its subjects, and requests for it from anyone other than the authorities are refused.
4. A filed report is never edited; a correction is an amended report referencing the prior one.
5. The report and its supporting documents are kept at least five years from filing and given to the authorities on request.
