---
type: use-case
title: "Schedule and Dispatch Technician"
description: "Promise the customer an arrival window, assign technicians with the required skills, territory, and availability, confirm parts, and dispatch the work."
tags: [equipment-service, canonical-model, use-case]
---

# Schedule and Dispatch Technician

## Goal

The customer gets a window the business can keep, and the technician who arrives can fix the machine: qualified for the equipment and service type, in the right territory, with time in the schedule and the likely parts on the van or at the site.

## Actors

Dispatcher ([Dispatcher](../../../../industry-patterns/behavior/equipment-service.md#actors-and-roles)) (primary); Service Coordinator (agrees the window); Technician; Parts Coordinator.

## Trigger

A Service Work Order is opened and needs a visit; a held order's hold is cleared; a visit ended Not Performed or Partially Completed and needs another.

## Preconditions

The Service Work Order is New, or On Hold with the reason cleared; its coverage is determined.

## Input

Service Work Order (equipment, site, service type, priority, service level clocks); required Skills derived from service type and Equipment Category; technician Skills with certifications, territories, availability; van and site stock.

## Context

The window is a promise to the customer; the assignment is an internal decision that may change up to the day. Many businesses promise windows days ahead and assign technicians the evening before or the morning of the visit, so a work order may be Scheduled with no technician. Dispatch is the commitment to the technician. Skills are derived, not chosen: a technician without the required certification must not be sent, however close.

## Flow

1. The coordinator agrees an arrival window with the customer, inside the response target where one applies ([Service Work Order.promise-window](../work-effort/service-work-order.md#operations)); the order is Scheduled. *Rules:* [Service Work Order](../work-effort/service-work-order.md#integrity-rules) rule 3; [Service Level Clock](../work-effort/service-level-clock.md#integrity-rules) rule 6.
2. The dispatcher lists candidate technicians who hold every required Skill with a certification valid on the visit date, cover the site's territory, and are available for the window and the estimated duration.
3. The dispatcher proposes and confirms the assignment ([Assignment.propose](../work-effort/assignment.md#operations), [Assignment.confirm](../work-effort/assignment.md#operations)). *Rules:* [Assignment](../work-effort/assignment.md#integrity-rules) rules 1, 2 and 3.
4. The Parts Coordinator checks the order's Parts Requirements against the technician's van stock and the branch; missing parts are reserved, transferred to the van, or ordered for delivery to the site ([Inventory Item.transfer](../../resource/inventory-item/inventory-item.md#operations)).
5. The dispatcher dispatches the order to the technician ([Service Work Order.dispatch](../work-effort/service-work-order.md#operations)); the technician receives the order with equipment history, site access notes, checklist, and parts. *Rules:* [Service Work Order](../work-effort/service-work-order.md#integrity-rules) rule 3.
6. The technician departs; travel time may be recorded from dispatch ([Time Entry.record](../../workforce/time-entry/time-entry.md#operations)). *Rules:* [Service Work Order](../work-effort/service-work-order.md#integrity-rules) rule 5.
7. The technician arrives and starts the visit ([Service Event.start](../service-event/service-event.md#operations), [Assignment.start](../work-effort/assignment.md#operations), [Service Work Order.start](../work-effort/service-work-order.md#operations)); the response clock stops ([Service Level Clock.stop](../work-effort/service-level-clock.md#operations)). *Rules:* [Service Level Clock](../work-effort/service-level-clock.md#integrity-rules) rule 5.

## Alternatives / Conditions

- 1a. The customer wants a later date than the response target: the window is promised and the clock paused with reason customer-requested later appointment, where the agreement lists it ([Service Level Clock.pause](../work-effort/service-level-clock.md#operations)). *Rules:* [Service Level Clock](../work-effort/service-level-clock.md#integrity-rules) rule 3.
- 2a. No qualified technician is available in the window: the dispatcher offers another window, borrows from a neighboring territory, or schedules a crew where a certified technician supervises; the customer is told.
- 2b. The order needs two technicians (heavy lift, two-person rule): two assignments are made; dispatch waits for both.
- 3a. Reassignment before dispatch: the first assignment is cancelled ([Assignment.cancel](../work-effort/assignment.md#operations)) and a new one confirmed. *Rules:* [Assignment](../work-effort/assignment.md#integrity-rules) rule 4.
- 4a. A required part cannot arrive before the window: the order is put on hold awaiting parts with the supply's expected date ([Service Work Order.hold](../work-effort/service-work-order.md#operations)), and the window is renegotiated when it is cleared ([Service Work Order.resume](../work-effort/service-work-order.md#operations)). *Rules:* [Service Work Order](../work-effort/service-work-order.md#integrity-rules) rule 4.
- 5a. A service level warning is raised before dispatch: the dispatcher escalates to the service manager and may reassign higher-priority work.
- 7a. The technician cannot get access or the customer is absent: the visit is recorded Not Performed with the reason ([Service Event.record-not-performed](../service-event/service-event.md#operations)); the order is held awaiting access and rescheduled. *Rules:* [Service Event](../service-event/service-event.md#integrity-rules) rule 2.
- 7b. The priority changes after logging: the clock targets are recalculated from the original start ([Service Level Clock.recalculate](../work-effort/service-level-clock.md#operations)). *Rules:* [Service Level Clock](../work-effort/service-level-clock.md#integrity-rules) rule 4.

## Outcome

The order is Dispatched or In Progress with a confirmed, qualified technician and the parts arranged, or on hold with a reason.

## Output

Promised window; confirmed Assignments; parts transfers or orders; dispatch; travel Time Entries; started Service Visit.

## Postconditions

The assignment history shows who was responsible at each time; the response clock's result is final once stopped.

## Related Use Cases

[Log Service Request](log-service-request.md) or [Generate Maintenance Work from Meter Reading](generate-maintenance-work-from-meter-reading.md) precede it; [Complete Service Visit](complete-service-visit.md) follows.

## Invoked Entity Operations

[Service Work Order.promise-window](../work-effort/service-work-order.md#operations); [Assignment.propose](../work-effort/assignment.md#operations); [Assignment.confirm](../work-effort/assignment.md#operations); [Assignment.cancel](../work-effort/assignment.md#operations); [Assignment.start](../work-effort/assignment.md#operations); [Inventory Item.transfer](../../resource/inventory-item/inventory-item.md#operations); [Service Work Order.dispatch](../work-effort/service-work-order.md#operations); [Service Work Order.hold](../work-effort/service-work-order.md#operations); [Service Work Order.resume](../work-effort/service-work-order.md#operations); [Service Work Order.start](../work-effort/service-work-order.md#operations); [Time Entry.record](../../workforce/time-entry/time-entry.md#operations); [Service Event.start](../service-event/service-event.md#operations); [Service Event.record-not-performed](../service-event/service-event.md#operations); [Service Level Clock.pause](../work-effort/service-level-clock.md#operations); [Service Level Clock.stop](../work-effort/service-level-clock.md#operations); [Service Level Clock.recalculate](../work-effort/service-level-clock.md#operations)
