---
type: use-case
title: "Implement Engineering Change"
description: "Take an approved Engineering Change Request through an Engineering Change Order that creates new revisions of the affected items with an effectivity and dispositions for stock, work in process, and the field."
tags: [manufacturing, canonical-model, use-case]
---

# Implement Engineering Change

## Goal

A design or process change reaches production in a controlled way: new revisions and versions take effect on a stated date, serial, or lot; existing stock, open orders, and shipped units are dealt with as decided; and the old definitions remain as history.

## Actors

Engineering change coordinator ([Engineer](../../../../industry-patterns/behavior/manufacturing.md#roles)) (primary); change control board (design engineering, manufacturing engineering, quality, and for cost-relevant changes purchasing and finance); planner (for effectivity and dispositions).

## Trigger

An Engineering Change Request is submitted: from a Corrective Action, a customer requirement, a cost reduction, a supplier change, or an obsolete component.

## Preconditions

The affected Parts, BOMs, Routings, and Specifications are released.

## Input

Engineering Change Request with reason, change class, and proposed change; affected items; stock, open order, and installed-base quantities.

## Context

The request decides whether to change; the order decides how and when. Separating them keeps rejected ideas from touching item records and lets one approved request be implemented in several orders (for example per plant). Interchangeability decides between a new revision and a new part number. Use-up effectivity lets old stock be consumed before the change takes effect.

## Flow

1. The coordinator submits the request ([Engineering Change.submit](../bill-of-material/engineering-change.md#operations)) and the affected functions analyze impact on inventory, open orders, cost, and installed units ([Engineering Change.analyze-impact](../bill-of-material/engineering-change.md#operations)). *Rules:* [Engineering Change](../bill-of-material/engineering-change.md#integrity-rules) rule 2.
2. The board approves the request ([Engineering Change.approve](../bill-of-material/engineering-change.md#operations)). *Rules:* [Engineering Change](../bill-of-material/engineering-change.md#integrity-rules) rules 1 and 4.
3. The coordinator creates the change order ([Engineering Change Order.create](../bill-of-material/engineering-change-order.md#operations)) and adds each affected item with its to-revision, effectivity, and dispositions for stock, work in process, open orders, and field units ([Engineering Change Order.add-affected-item](../bill-of-material/engineering-change-order.md#operations)). *Rules:* [Engineering Change Order](../bill-of-material/engineering-change-order.md#integrity-rules) rules 3 and 6.
4. The coordinator submits the order and the board approves it ([Engineering Change Order.submit](../bill-of-material/engineering-change-order.md#operations), [Engineering Change Order.approve](../bill-of-material/engineering-change-order.md#operations)). *Rules:* [Engineering Change Order](../bill-of-material/engineering-change-order.md#integrity-rules) rule 1.
5. Release creates the new revisions and BOM and routing versions with the effectivity and supersedes the old ones from that point ([Engineering Change Order.release](../bill-of-material/engineering-change-order.md#operations), [Bill of Material.supersede](../bill-of-material/bill-of-material.md#operations), [Routing.supersede](../routing/routing.md#operations)). *Rules:* [Engineering Change Order](../bill-of-material/engineering-change-order.md#integrity-rules) rules 2 and 4; [Bill of Material](../bill-of-material/bill-of-material.md#integrity-rules) rules 1 and 2; [Routing](../routing/routing.md#integrity-rules) rule 3.
6. The dispositions are carried out: stock is used up, reworked, or scrapped; open orders keep their exploded BOM or are reworked; field units are left, upgraded at next service, or recalled ([Engineering Change Order.implement](../bill-of-material/engineering-change-order.md#operations)). *Rules:* [Engineering Change Order](../bill-of-material/engineering-change-order.md#integrity-rules) rules 5 and 7.
7. When every disposition is done, the order is closed and the request is marked incorporated ([Engineering Change Order.close](../bill-of-material/engineering-change-order.md#operations), [Engineering Change.incorporate](../bill-of-material/engineering-change.md#operations)).

## Alternatives / Conditions

- 2a. The board rejects the request: the reason is recorded ([Engineering Change.reject](../bill-of-material/engineering-change.md#operations)); nothing changes. *Rules:* [Engineering Change](../bill-of-material/engineering-change.md#integrity-rules) rule 3.
- 2b. The requester withdraws it ([Engineering Change.withdraw](../bill-of-material/engineering-change.md#operations)).
- 3a. The change is not interchangeable (form, fit, or function differs): a new part number is created and the parent BOMs are changed instead of a new revision.
- 3b. A temporary deviation is enough (for a stated quantity or period): it is handled as a deviation, not a change order.
- 5a. Use-up effectivity: the effective date is projected from on-hand and on-order stock and moves as that stock is consumed; planning shows the date.
- 6a. Recall disposition: a field campaign is created for the serial numbers built with the old revision, found through [Product Genealogy](../production-run/product-genealogy.md).
- 7a. The change is abandoned before release: the order is cancelled ([Engineering Change Order.cancel](../bill-of-material/engineering-change-order.md#operations)) and the request returns for a new order or withdrawal.

## Outcome

The new revisions are released with their effectivity; the old ones are superseded; dispositions are carried out.

## Output

Approved and incorporated Engineering Change Request; closed Engineering Change Order; new Part revisions, BOM and Routing versions; disposition records; field campaign where required.

## Postconditions

Orders exploded after the effectivity use the new versions; the full change history is kept on each item.

## Related Use Cases

[Record Nonconformance and Disposition](../../quality/use-cases/record-nonconformance-and-disposition.md) may raise the Corrective Action that starts it; [Release Manufacturing Order](release-manufacturing-order.md) uses the version effective on the planned start.

## Invoked Entity Operations

[Engineering Change.submit](../bill-of-material/engineering-change.md#operations); [Engineering Change.analyze-impact](../bill-of-material/engineering-change.md#operations); [Engineering Change.approve](../bill-of-material/engineering-change.md#operations); [Engineering Change.reject](../bill-of-material/engineering-change.md#operations); [Engineering Change.withdraw](../bill-of-material/engineering-change.md#operations); [Engineering Change.incorporate](../bill-of-material/engineering-change.md#operations); [Engineering Change Order.create](../bill-of-material/engineering-change-order.md#operations); [Engineering Change Order.add-affected-item](../bill-of-material/engineering-change-order.md#operations); [Engineering Change Order.submit](../bill-of-material/engineering-change-order.md#operations); [Engineering Change Order.approve](../bill-of-material/engineering-change-order.md#operations); [Engineering Change Order.release](../bill-of-material/engineering-change-order.md#operations); [Engineering Change Order.implement](../bill-of-material/engineering-change-order.md#operations); [Engineering Change Order.close](../bill-of-material/engineering-change-order.md#operations); [Engineering Change Order.cancel](../bill-of-material/engineering-change-order.md#operations); [Bill of Material.supersede](../bill-of-material/bill-of-material.md#operations); [Routing.supersede](../routing/routing.md#operations)
