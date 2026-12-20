---
type: entity
title: "Controlled Document"
---

# Controlled Document

Subject: [Documents and Evidence](../README.md). ABE: [Controlled Document](README.md).

## Definition and detail

A document whose content is governed: identified, versioned, reviewed and approved before use, and superseded rather than overwritten, so that every use of it can be traced to the exact version in force. Procedures, method statements, work plans, drawings, forms, and policy wordings are controlled documents.

Logical attributes: Document Identifier; Document Number; Title; Document Type; Version; Version Status; Scope; Owner; Prepared By; Reviewed By; Approved By; Approved At; Effective From; Effective Through; Supersedes Version; Review Due Date; Content Reference.

### In industries

- **Lift Plan** (Crane Rental): the controlled plan for a crane lift; see [Lift Plan](lift-plan.md).

## Source terminology

No pattern binds the base concept directly; the patterns bind its specializations named above.

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Controlled Document | supersedes | Controlled Document | 1:0..1 | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |

## Lifecycle

- **Draft → In Review**: the preparer submits the version for review.
- **In Review → Approved**: every approver the document type requires has approved this version.
- **In Review → Draft**: a reviewer rejects it with reasons; the rejected review is kept.
- **Approved → Released**: the version is issued for use from its effective date; releasing it supersedes the previously released version of the same document and scope.
- **Released → Superseded**: a later version is released; terminal for this version.
- **Any → Withdrawn**: the document is no longer to be used, with a reason; terminal.

## Operations

- draft
- submit
- approve
- reject
- release
- revise
- supersede
- withdraw

## Integrity rules

1. Only one version of a document number and scope is Released on any date; releasing a new version supersedes the previous one in the same act.
2. The content of an Approved or Released version is never changed; any change creates a new version that goes through review and approval again.
3. Where the document type requires independent approval, the approver cannot be the preparer of the same version.
4. Each use of a controlled document (an activity performed to it, a decision relying on it) records the version used; a use of a version that was not Released on the date of use is refused or recorded as a deviation.
5. A Released version past its Review Due Date stays in force but is reported to its owner for review.
