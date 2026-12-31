---
type: entity
title: "Work Effort"
---

# Work Effort

Subject: [Work and Projects](../README.md).

Also known as: Setup Activity (Crane Rental), Lift Activity (Crane Rental), Teardown Activity (Crane Rental), Work Effort (Equipment Service), Task (Professional Services), Work Effort (Professional Services), Provisioning Task (Telecommunications).

## Definition and detail

A planned or performed unit of work, including a process, project, phase, task, activity, case step, or service action.

Logical attributes: Work Effort Identifier; Work Type; Work Name; Work Status; Planned Start; Planned End; Actual Start; Actual End; Parent Work Effort reference.

### In industries

- **Setup Activity** (Crane Rental): Rigging up, assembly, counterweighting, and outrigger or track setup of a crane at the site, with actual times; charged as assembly where the agreement says so, and followed by the post-assembly inspection before the crane may be used. Attributes: Activity Identifier; Job Order; Crane Asset; Configuration; Actual Start; Actual End; Assembly Director.
- **Lift Activity** (Crane Rental): A lift or series of picks as performed, recording the [Lift Plan](../../document/controlled-document/lift-plan.md) version followed, the crane and configuration used, actual times, observations, and outcome. Attributes: Activity Identifier; Job Order; Lift Plan Version; Crane Asset; Configuration; Lift Director; Operator; Actual Start; Actual End; Outcome.
- **Teardown Activity** (Crane Rental): Dismantling, loading out, and site restoration after service; charged as dismantle, separately from rent. Attributes: Activity Identifier; Job Order; Crane Asset; Actual Start; Actual End.
- **Work Effort** (Equipment Service): Planned or performed unit of work within a request, hierarchical (phase → task) and sequenced, optionally assigned to one of the request's Technicians.
- **Task** (Professional Services): Unit of work within a Project. Attributes: Task Identifier; Task Name; Task Description; Task Status; Planned Start Date; Planned End Date; Estimated Hours; Actual Hours.
- **Work Effort** (Professional Services): generalized task, phase, milestone, activity, or matter step; may contain child Work Efforts.
- **Provisioning Task** (Telecommunications): A unit of configuration, activation, installation, testing, or recovery work. Attributes: Task Identifier; Task Type; Task Status; Service or Resource Order; Assigned Role or System; Planned Start; Actual Start; Completed At; Result.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/cross-industry.md](../../../../industry-patterns/cross-industry.md#work-effort) | Work Effort |
| [industry-patterns/crane-rental-orchestration.md](../../../../industry-patterns/crane-rental-orchestration.md#delivery-setup-and-release) | Setup Activity |
| [industry-patterns/crane-rental-orchestration.md](../../../../industry-patterns/crane-rental-orchestration.md#lift-execution) | Lift Activity |
| [industry-patterns/crane-rental-orchestration.md](../../../../industry-patterns/crane-rental-orchestration.md#return-and-maintenance) | Teardown Activity |
| [industry-patterns/equipment-service.md](../../../../industry-patterns/equipment-service.md#service-execution) | Work Effort |
| [industry-patterns/professional-services.md](../../../../industry-patterns/professional-services.md#projects-and-delivery) | Task |
| [industry-patterns/professional-services.md](../../../../industry-patterns/professional-services.md#projects-and-delivery) | Work Effort |
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#fulfillment-and-activation) | Provisioning Task |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Lift Activity | uses | [Crane Asset](../../resource/equipment-model/equipment.md) | M:1 | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| Lift Activity | uses | [Crane Configuration](../../resource/equipment-model/equipment-configuration.md) | M:1 | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| Lift Activity | records | [Operational Observation](../../../../industry-patterns/crane-rental-orchestration.md#concepts-applications-typically-add) | 1:M | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| Setup Activity | receives | [Inspection](../../quality/quality-plan/inspection.md) | 1:M | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| [Business Event](../status-type/business-event.md) | may trigger | Work Effort | 1:M | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| Work Effort | contains | Work Effort | 1:M | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| [Assignment](assignment.md) | allocates to | Work Effort | M:1 | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| Work Effort | produces | [Outcome](outcome.md) | 1:M | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| [Project](../project/project.md) | contains | Task | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| Task | is supported by | [Time Entry](../../workforce/time-entry/time-entry.md) | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| [Service Order](../../network/service-order/service-order.md) | contains | Provisioning Task | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| Work Effort | contains | Work Effort | 1:M (parent to child) | [equipment-service](../../../../industry-patterns/equipment-service.md) |

## Lifecycle

- **Planned → In Progress**: work on it starts.
- **In Progress → Completed**: the work is done. Terminal.
- **Planned or In Progress → Cancelled**: with a reason. Terminal.

## Operations

- plan
- start
- complete
- cancel

## Integrity rules

1. A parent Work Effort completes only after each of its child Work Efforts is completed or cancelled.
2. A Work Effort assigned to a person may be assigned only to someone with an active Assignment on the work it belongs to.
