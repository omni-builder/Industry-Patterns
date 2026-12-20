---
type: use-case
title: "Decompose and Fulfil Service Order"
description: "Decompose product order items into service and resource orders, assign resources and numbers, provision, test, and activate, then complete the product order and start billing."
tags: [telecommunications, canonical-model, use-case]
---

# Decompose and Fulfil Service Order

## Goal

Deliver every item of a submitted Product Order by decomposing it into the service and resource work it needs, carrying that work out in dependency order, and activating the customer's products with a correct billing start, with every step traceable back to the order item.

## Actors

Order management (decomposition); Network Engineer; Field Technician; Order Manager (fallout); provisioning and activation systems acting for the provider.

## Trigger

A Product Order is acknowledged ([Capture Product Order](capture-product-order.md)).

## Preconditions

Each product order item is valid and qualified. The Service Specifications and Resource Specifications that implement the offerings are active.

## Input

Product order items with actions and dependencies; the product-to-service mapping from the catalog; installation address and appointment; inventory of resources and identifiers.

## Context

The fibre bundle from the capture example: an add item for Fibre Broadband (parent), Access Line, and Voice Line. The access line needs a technician visit to install the optical network terminal; the voice line needs a telephone number (here the ported number) and a voice profile.

## Flow

1. Decompose each product order item into service order items that realize its customer-facing services, and those into resource order items: [Product Order.decompose](../../request/order/product-order.md#operations); [Product Order Item.decompose](../../request/order/product-order-item.md#operations). Enforces [Product Order](../../request/order/product-order.md#integrity-rules) rule 3 and [Service Order](../service-order/service-order.md#integrity-rules) rule 1.
2. Create the Product Instances in Pending Active: [Product Instance.create](../../product/product-instance/product-instance.md#operations).
3. Acknowledge and start the service order: [Service Order.acknowledge](../service-order/service-order.md#operations); [Service Order.start](../service-order/service-order.md#operations). Items start only when the items they depend on are completed (Service Order rule 2).
4. Design the access service: [Service Order Item.design](../service-order/service-order-item.md#operations).
5. Assign the resources: a port on the optical line terminal, a splitter output, and the customer's ONT; and the telephone number to the voice service: [Service Order Item.assign-resources](../service-order/service-order-item.md#operations); [Service-Resource Assignment.assign](../service-instance/service-resource-assignment.md#operations); [Communication Identifier.assign](../network-resource/communication-identifier.md#operations). Enforces [Service-Resource Assignment](../service-instance/service-resource-assignment.md#integrity-rules) rules 1–2 and [Communication Identifier](../network-resource/communication-identifier.md#integrity-rules) rule 2.
6. Issue the resource order for the field installation; the technician installs and records the ONT serial number: [Resource Order.issue](../service-order/resource-order.md#operations); [Resource Order.complete](../service-order/resource-order.md#operations).
7. Provision the access and voice services in the network; the product order items reach their point of no return when the first service order item starts provisioning: [Service Order Item.provision](../service-order/service-order-item.md#operations); [Product Order Item.reach-point-of-no-return](../../request/order/product-order-item.md#operations). Enforces [Service Order Item](../service-order/service-order-item.md#integrity-rules) rule 2.
8. Test the service (line sync, throughput, call test): [Service Order Item.test](../service-order/service-order-item.md#operations).
9. Activate the services after the blocking tests pass, setting the billing effective date: [Service Activation.activate](../service-activation/service-activation.md#operations); [Service Instance.activate](../service-instance/service-instance.md#operations). Enforces [Service Activation](../service-activation/service-activation.md#integrity-rules) rules 1–2.
10. Complete the service order items and the service order, which reports completion to the product order items: [Service Order Item.complete](../service-order/service-order-item.md#operations); [Service Order.complete](../service-order/service-order.md#operations). Enforces Service Order rule 3.
11. Activate the Product Instances; their recurring charges start from their own activation date, prorated for the first period: [Product Instance.activate](../../product/product-instance/product-instance.md#operations); [Price.prorate](../../product/offering/price.md#operations). Enforces [Product Instance](../../product/product-instance/product-instance.md#integrity-rules) rule 3 and [Price](../../product/offering/price.md#integrity-rules) rule 3.
12. Complete each product order item and then the order: [Product Order Item.complete](../../request/order/product-order-item.md#operations); [Product Order.complete](../../request/order/product-order.md#operations). Enforces Product Order rule 6.

## Alternatives / Conditions

1. **Automatic step fails (fallout)** (steps 5–9): [Service Order Item.report-fallout](../service-order/service-order-item.md#operations); the Order Manager repairs the data or the network and retries: [Service Order Item.retry](../service-order/service-order-item.md#operations), or fails the item: [Service Order Item.fail](../service-order/service-order-item.md#operations) (Service Order rule 5).
2. **No port capacity at the cabinet** (step 5): hold the service order: [Service Order.hold](../service-order/service-order.md#operations) and raise a capacity request; tell the customer the new date.
3. **Technician visit missed** (step 6): reschedule the appointment; the resource order stays Scheduled: [Resource Order.schedule](../service-order/resource-order.md#operations).
4. **Activation test fails after activation** (step 9): [Service Activation.roll-back](../service-activation/service-activation.md#operations); the billing start is withdrawn and any charges raised from it reversed (Service Activation rule 3).
5. **Customer cancels before the point of no return**: [Product Order Item.cancel](../../request/order/product-order-item.md#operations); completed service items are rolled back and resources released (Service Order rule 4); [Product Instance.abort](../../product/product-instance/product-instance.md#operations).
6. **Port not yet confirmed** (step 5): the voice item waits for the port; see [Port In Number](port-in-number.md) (Product Order Item rule 5).
7. **Modify or delete items**: a modify item changes the existing Service Instance: [Service Instance.modify](../service-instance/service-instance.md#operations); a delete item terminates it and releases only its own assignments: [Service Instance.terminate](../service-instance/service-instance.md#operations); [Product Instance.terminate](../../product/product-instance/product-instance.md#operations) (Service Order Item rule 3; Product Instance rule 4 for early termination).

## Outcome

The customer's products are active, their services and resources recorded in inventory, and billing started from the right dates.

## Output

Activated Product Instances and Service Instances; resource and identifier assignments; installed equipment serial numbers; completion notice to the customer; billing start dates.

## Postconditions

Every product order item traces to the service and resource order items that implemented it. The Product Order is Completed. Charges for the first partial period are prorated.

## Related Use Cases

[Capture Product Order](capture-product-order.md); [Port In Number](port-in-number.md); [Rate Usage and Close Bill Cycle](rate-usage-and-close-bill-cycle.md).

## Invoked Entity Operations

[Product Order.decompose](../../request/order/product-order.md#operations); [Product Order Item.decompose](../../request/order/product-order-item.md#operations); [Product Instance.create](../../product/product-instance/product-instance.md#operations); [Service Order.acknowledge](../service-order/service-order.md#operations); [Service Order.start](../service-order/service-order.md#operations); [Service Order Item.design](../service-order/service-order-item.md#operations); [Service Order Item.assign-resources](../service-order/service-order-item.md#operations); [Service-Resource Assignment.assign](../service-instance/service-resource-assignment.md#operations); [Communication Identifier.assign](../network-resource/communication-identifier.md#operations); [Resource Order.issue](../service-order/resource-order.md#operations); [Resource Order.complete](../service-order/resource-order.md#operations); [Service Order Item.provision](../service-order/service-order-item.md#operations); [Product Order Item.reach-point-of-no-return](../../request/order/product-order-item.md#operations); [Service Order Item.test](../service-order/service-order-item.md#operations); [Service Activation.activate](../service-activation/service-activation.md#operations); [Service Instance.activate](../service-instance/service-instance.md#operations); [Service Order Item.complete](../service-order/service-order-item.md#operations); [Service Order.complete](../service-order/service-order.md#operations); [Product Instance.activate](../../product/product-instance/product-instance.md#operations); [Price.prorate](../../product/offering/price.md#operations); [Product Order Item.complete](../../request/order/product-order-item.md#operations); [Product Order.complete](../../request/order/product-order.md#operations)
