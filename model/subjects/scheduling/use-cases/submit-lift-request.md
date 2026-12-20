---
type: use-case
title: "Submit Lift Request"
description: "Capture a customer's request for a crane or a lift and qualify it so that it can be surveyed and quoted."
tags: [crane-rental, canonical-model, use-case]
---

# Submit Lift Request

## Goal

Turn a customer's call, email, or portal request for a crane into a qualified Lift Request: the customer, site, dates, service model, and loads are known well enough to choose a crane class, the customer may be extended credit, and the demand is on the dispatcher's board as a tentative need.

## Actors

Sales Representative or Dispatcher (primary); Customer; Credit Controller.

## Trigger

A customer asks for a crane, a lift, or a price.

## Preconditions

The customer is a known Party, or enough is given to register one.

## Input

Customer and contact; Job Site address or coordinates; requested start and end; service model (bare, operated, managed lift); loads with weights and their sources; maximum radius and hook height if known; site constraints the customer knows of.

## Context

Demand intake. Most requests are incomplete; qualifying them before anyone surveys or quotes avoids wasted surveys and quotes on cranes that cannot reach.

## Flow

1. Identify the customer and confirm the requester can order for it — [Party Role.verify-role](../../party/party/party-role.md#operations). Enforces [Party Role](../../party/party/party-role.md#integrity-rules) rule 2 and [Party Relationship](../../party/party/party-relationship.md#integrity-rules) rule 3.
2. Record the [Job Site](../../location/site/site.md) with its jurisdiction, or select an existing one ([Site](../../location/site/site.md#integrity-rules) rules 1, 3, 4).
3. Record the Lift Request with the service model — [Lift Request.submit](../../request/request/service-request.md#operations) — dates, and each Load Requirement with its weight source; customer-declared values are marked unverified ([Service Request](../../request/request/service-request.md#integrity-rules) rule 4).
4. Capture the demand with its window and priority — [Demand.capture](../demand/demand.md#operations). Enforces [Demand](../demand/demand.md#integrity-rules) rules 1 and 2.
5. Derive the resource requirements: crane capacity class and reach, support units (counterweight truck, mats), operator certification for operated rental, travel and assembly days — [Requirement.derive](../demand/requirement.md#operations). Enforces [Requirement](../demand/requirement.md#integrity-rules) rules 1 and 2.
6. Check the customer's credit: account in good standing and the estimated rental within the credit limit.
7. Mark the request Qualified — [Lift Request.qualify](../../request/request/service-request.md#operations) — or list the missing information and return it to the customer — [Lift Request.request-information](../../request/request/service-request.md#operations) (Service Request rule 3: a request still incomplete after the waiting period is declined or withdrawn).
8. Where the site is unknown to the provider, the lift looks critical, or ground or power lines are uncertain, request a site survey — [Site Assessment.request](../../location/site/site-assessment.md#operations).

## Alternatives / Conditions

1. **Load weight unknown** (step 3): the request may still be qualified for a budget quote, but the lift is planned as critical with a contingency until the weight is verified ([Lift Plan](../../document/controlled-document/lift-plan.md#integrity-rules) rule 4).
2. **New customer without credit** (step 6): the request continues for a cash or deposit customer only; credit application is routed to the Credit Controller and no confirmed reservation is made until it is decided.
3. **Account on credit hold** (step 6): the request is recorded but not qualified; the customer is told why. If the hold is not lifted, the request is declined with the reason — [Lift Request.decline](../../request/request/service-request.md#operations) (Service Request rule 2).
4. **Bare rental requested** (step 3): the customer is told before quoting that a certificate of insurance or damage waiver and the names of certified operators are needed before the crane goes on rent ([Rental Agreement](../../agreement/agreement/rental-agreement.md#integrity-rules) rules 3 and 4).
5. **Requested dates in the past or start after end** (step 4): refused by Demand rule 1.

## Outcome

A Qualified Lift Request with its demand and requirements, or a request returned for information.

## Output

Lift Request; Demand with Resource Requirements; site survey request where needed.

## Postconditions

The source of every customer-supplied value is recorded; the demand is visible for tentative reservation.

## Related Use Cases

Followed by [Build and Accept Rental Quote](../../agreement/use-cases/build-and-accept-rental-quote.md) and [Reserve Crane and Crew](reserve-crane-and-crew.md).

## Invoked Entity Operations

[Party Role.verify-role](../../party/party/party-role.md#operations); [Demand.capture](../demand/demand.md#operations); [Requirement.derive](../demand/requirement.md#operations); [Site Assessment.request](../../location/site/site-assessment.md#operations); [Lift Request.submit](../../request/request/service-request.md#operations); [Lift Request.qualify](../../request/request/service-request.md#operations); [Lift Request.request-information](../../request/request/service-request.md#operations); [Lift Request.decline](../../request/request/service-request.md#operations)

## Role definitions

- [Sales Representative, Dispatcher, Customer](../../../../industry-patterns/behavior/crane-rental.md#actors-and-roles)
