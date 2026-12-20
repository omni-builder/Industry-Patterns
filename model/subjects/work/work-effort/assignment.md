---
type: entity
title: "Assignment"
---

# Assignment

Subject: [Work and Projects](../README.md). ABE: [Work Effort](README.md).

Also known as: Assignment (Scheduling), Crew Assignment (Crane Rental), Service Request Assignment (Equipment Service), Claim Assignment (Insurance), Provider Assignment (Physical Therapy), Project Assignment (Professional Services).

## Definition and detail

The allocation of a party, party role, or resource to work or a responsibility (a Work Effort, a demand, a case, or a project) for a period, with a stated role.

Logical attributes: Assignment Identifier; Assignment Role; Assignment Status; Allocation; Assigned From; Assigned Through.

### In industries

- **Assignment** (Scheduling): The commitment of one or more Resources to a Demand for a defined period and context.
- **Crew Assignment** (Crane Rental): A Person's scheduled operational role on a Job Order, movement, setup, or Lift. Attributes: Assignment Identifier; Person; Role; Job Order; Shift; Start Time; End Time; Status; Qualification Verification; Supervisor. A crew assignment to operate a crane is refused unless the person holds, on every work date, a certification for the crane's type and capacity (US: OSHA 1926.1427) and, where the employer requires, a competency evaluation on that model; riggers and signal persons hold the qualification their role requires.
- **Service Request Assignment** (Equipment Service): Commitment of a Technician to a Service Request or [Service Work Order](service-work-order.md) visit (and, in Standard, to a period). A job may need several Technicians who together cover all required Skills. Dispatch chooses among technicians who cover the service site's territory, hold the skills, are available for the promised window, and, where the job needs parts, carry them in van stock or can collect them on the way. Attributes: Assignment Identifier; Technician; Service Work Order; Visit; Assignment Role (lead, assisting); Planned Start; Planned End; Assignment Status; Accepted At.
- **Claim Assignment** (Insurance): Allocation of responsibility for a Claim, Exposure, investigation, or task. Attributes: Assignment Identifier; Assignment Type; Assigned Role or Party; Assignment Status; Assigned Date; Due Date; Authority Limit.
- **Provider Assignment** (Physical Therapy): A Provider's responsibility within an Episode, Plan of Care, Visit, or program. Attributes: Assignment Identifier; Assignment Role; Assignment Status; Assigned Date; Effective From; Effective Through; Supervising Provider; Responsibility.
- **Project Assignment** (Professional Services): A Professional's role and responsibility on a Project. Attributes: Assignment Identifier; Assignment Role; Assignment Status; Assignment Start Date; Assignment End Date; Allocation Percentage; Planned Hours; Booking Type (soft or hard); Cost Rate; Billing Rate Override.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/cross-industry.md](../../../../industry-patterns/cross-industry.md#assignment) | Assignment |
| [modeling-patterns/service-scheduling.md](../../../../modeling-patterns/service-scheduling.md#assignment) | Assignment |
| [industry-patterns/crane-rental-orchestration.md](../../../../industry-patterns/crane-rental-orchestration.md#crew-assignment) | Crew Assignment |
| [industry-patterns/equipment-service.md](../../../../industry-patterns/equipment-service.md#service-request-assignment) | Service Request Assignment |
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#claim-assignment) | Claim Assignment |
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#provider-assignment) | Provider Assignment |
| [industry-patterns/professional-services.md](../../../../industry-patterns/professional-services.md#detailed-logical-model) | Project Assignment |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Party Role](../../party/party/party-role.md) | receives | Assignment | 1:M | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| Assignment | allocates to | [Work Effort](work-effort.md) | M:1 | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| [Job Order](work-order.md) | has | Crew Assignment | 1:M | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| [Claim](../../coverage/coverage/insurance-claim.md) | receives | Claim Assignment | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| [Claim Exposure](../../coverage/loss-event/claim-exposure.md) | receives | Claim Assignment | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| [Therapy Provider](../../care/health-care-organization/provider.md) | receives | Provider Assignment | 1:M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| [Project](../project/project.md) | has | Project Assignment | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| [Professional](../../workforce/worker/worker.md) | participates through | Project Assignment | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| [Service Work Order](service-work-order.md) | has | Service Request Assignment | 1:M | [equipment-service](../../../../industry-patterns/equipment-service.md) |
| [Billing Rate](../../product/offering/price.md) | prices | Project Assignment | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| [Staffing Request](../../workforce/staffing-request/staffing-request.md) | is filled by | Project Assignment | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| Service Request Assignment | is assigned to | [Technician](../../workforce/worker/worker.md) | M:1 | [equipment-service](../../../../industry-patterns/equipment-service.md) |

## Lifecycle

- **Proposed → Confirmed**: the coordinator commits the assignee, or the assignee accepts.
- **Confirmed → Active**: the assignee starts the work.
- **Active → Completed**: the assignee's part of the work is done. Terminal.
- **Proposed, Confirmed, or Active → Cancelled**: the assignee is released or replaced, with a reason; work already recorded under the assignment stays. Terminal.

## Operations

- propose
- confirm
- start
- complete
- cancel

## Integrity rules

1. The assignee must hold every capability, skill, or qualification the work requires, valid for the whole assigned period; an assignment that fails this is refused unless an authorized person records an exception.
2. The assignee must be available for the assigned period; allocations of one assignee that together exceed their availability in any period are refused unless the business allows overbooking for that role.
3. Assigned From is not later than Assigned Through.
4. Reassigning work cancels or ends the earlier assignment; it does not overwrite it, so the history shows who was responsible when.
