---
type: entity
title: "Engineering Change"
---

# Engineering Change

Subject: [Production](../README.md). ABE: [Bill of Material](README.md).

Specializes: [Change Request](../../request/order/change-request.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

A governed request (an engineering change request, ECR) to change a Product, Part, BOM, Routing, Specification, or controlling document, with the problem or opportunity it addresses, its impact analysis, and the decision on it. Approving an Engineering Change authorizes the change; it changes no definition by itself. The change is carried out by one or more [Engineering Change Orders](engineering-change-order.md), and one order may implement several approved requests.

Logical attributes: Change Identifier; Change Number; Change Class (form-fit-function, documentation only, process only); Reason Category (defect, cost reduction, customer request, regulatory, supplier change, obsolescence); Requested By; Requested Date; Proposed Change; Affected Items (proposed); Impact (cost, inventory, open orders, field units, certification); Priority; Change Status; Decision; Decided By; Decided Date.

Product, Product Version, Part, Part Revision, Specification, and BOM Version are distinct. Historical production must retain the definitions effective when work was executed.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#engineering-change) | Engineering Change |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Engineering Change | is implemented by | [Engineering Change Order](engineering-change-order.md) | M:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |
| [Corrective Action](../../quality/quality-plan/corrective-action.md) | may initiate | Engineering Change | 1:M | [manufacturing](../../../../industry-patterns/manufacturing.md) |

## Lifecycle

- **Submitted → Under Review**: the change analyst accepts the request and starts impact analysis.
- **Under Review → Approved**: the change board for the change class approves it; the request waits to be incorporated into an Engineering Change Order.
- **Under Review → Rejected**: the board declines it, with a reason. Terminal.
- **Approved → Incorporated**: the request is attached to a released Engineering Change Order.
- **Incorporated → Closed**: every order implementing it is implemented. Terminal.
- **Submitted or Under Review → Withdrawn**: the requester withdraws it. Terminal.

## Operations

- submit
- analyze-impact
- approve
- reject
- incorporate
- withdraw

## Integrity rules

1. Approval requires the approvers the change class names: a form-fit-function change needs design engineering, manufacturing engineering, and quality; a documentation-only change needs the document owner. Approval by fewer is refused.
2. A request cannot be approved without an impact analysis that states the effect on on-hand and on-order inventory, open Manufacturing Orders, and units already shipped.
3. A rejection or withdrawal records its reason; a rejected request is not reopened, a new request is submitted instead.
4. An approved request changes no Product, Part, BOM, Routing, or Specification until an [Engineering Change Order](engineering-change-order.md) implementing it is released.
