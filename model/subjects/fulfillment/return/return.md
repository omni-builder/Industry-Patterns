---
type: entity
title: "Return"
---

# Return

Subject: [Fulfillment and Logistics](../README.md). ABE: [Return](README.md).

Also known as: Return (Crane Rental), Return Material Authorization (Equipment Service).

## Definition and detail

Goods or equipment returned by a customer or user to the provider, recorded with the reason for the return, the condition in which they arrive, and what is done with them (the disposition: restock, repair, scrap, or refuse).

Logical attributes: Return Identifier; Return Number; Return Status; Return Reason; Requested At; Authorized At; Returned At; Receiving Location; Received By; Condition; Disposition.

### In industries

- **Return** (Crane Rental): The off-hire return of rented Equipment or Components to a provider-controlled location, or transfer of custody back to the provider, with the readings that settle usage and charges. Attributes: Return Identifier; Return Status; Returned At; Asset List; Receiving Location; Received By; Meter Reading; Fuel Level; Condition Summary.
- **Return** (E-Commerce): the return of sold goods for refund, exchange, or credit under the merchant's return policy; see [Sales Return](sales-return.md).
- **Return Material Authorization** (Equipment Service): Authorization for a customer to send a unit or part to the provider's depot for repair, exchange, or warranty credit; on receipt it creates a depot repair Service Work Order, and a loaner unit may be lent meanwhile. Attributes: Return Identifier; Return Number; Customer; Equipment or Serialized Unit; Reported Fault; Return Reason; Authorized At; Received At; Condition on Receipt; Disposition (repair, exchange, credit, scrap); Loaner Reference.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/crane-rental-orchestration.md](../../../../industry-patterns/crane-rental-orchestration.md#return) | Return |
| [industry-patterns/equipment-service.md](../../../../industry-patterns/equipment-service.md#return-material-authorization-enterprise) | Return Material Authorization (Enterprise) |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Return | may produce | [Damage Report](../../case/case/incident.md) | 1:M | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| Return | may produce | [Maintenance Work Order](../../work/work-effort/work-order.md) | 1:M | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| Return Material Authorization | creates | [Service Work Order](../../work/work-effort/service-work-order.md) | 1:0..1 | [equipment-service](../../../../industry-patterns/equipment-service.md) |

## Lifecycle

- **Expected → Received**: the goods or equipment arrive at the receiving location, or custody is handed back; the receipt time and receiver are recorded.
- **Received → Inspected**: condition is assessed against the condition when they left.
- **Inspected → Dispositioned**: each item's disposition (restock, repair, scrap, refuse and send back) is decided and its financial consequence recorded. Terminal.
- **Expected → Cancelled**: the return will not happen. Terminal.

## Operations

- expect
- receive
- inspect
- disposition
- cancel

## Integrity rules

1. Returned quantity never exceeds the quantity the customer received less quantity already returned.
2. The condition at receipt is recorded before any charge or credit that depends on it (damage, cleaning, refund) is decided.
3. Every received item gets a disposition; an item left without one after inspection is an open exception.
