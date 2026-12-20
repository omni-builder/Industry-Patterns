---
type: entity
title: "Lift Plan"
---

# Lift Plan

Subject: [Documents and Evidence](../README.md). ABE: [Controlled Document](README.md).

Specializes: [Controlled Document](controlled-document.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

The controlled, versioned plan for a crane lift or a series of similar lifts: the load, the crane and its configuration, where the crane stands and the load travels, the capacity and ground checks that show the lift is within limits, the people and their roles, and the conditions under which the lift may and may not proceed. The level of planning and approval it needs follows its [Lift Classification](../../classification/classification/classification.md).

Logical attributes: Lift Plan Identifier; Plan Number; Version; Version Status; Lift Classification; Job Order; Site; Site Assessment Relied On; Load Description; Load Weight; Load Weight Source (weighed, manufacturer data, shipping document, declared by customer); Rigging and Hook Block Weight; Gross Load; Crane Equipment; Crane Configuration; Crane Position; Maximum Radius; Rated Capacity at Radius; Load Chart Reference; Percent of Rated Capacity; Calculated Ground Bearing Pressure; Allowable Ground Bearing Pressure; Mat or Support Specification; Maximum Permitted Wind Speed and Source; Power-Line Distance and Voltage; Rigging Plan Reference; Lift Director; Prepared By; Approvals; Valid From; Valid Through.

### In industries

- **Lift Plan** (Crane Rental): Called a lift plan, critical lift plan, or (in the UK) a lift plan and method statement prepared by the Appointed Person. Under bare and operated rental the customer usually owns the plan and the rental company contributes the crane data; under a managed lift the rental company prepares and approves it.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/crane-rental-orchestration.md](../../../../industry-patterns/crane-rental-orchestration.md#lift-plan) | Lift Plan |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Job Order](../../work/work-effort/work-order.md) | has | Lift Plan | 1:M versions | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| Lift Plan | specifies | [Crane Configuration](../../resource/equipment-model/equipment-configuration.md) | 1:M | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| Lift Plan | references | [Load Requirement](../../../../industry-patterns/crane-rental-orchestration.md#concepts-applications-typically-add) | M:M | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| Lift Plan | supported by | [Capacity Evidence](../../../../industry-patterns/crane-rental-orchestration.md#concepts-applications-typically-add) | 1:M | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| Lift Plan | is classified as | [Lift Classification](../../classification/classification/classification.md) | M:1 | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| Lift Plan | relies on | [Site Survey](../../location/site/site-assessment.md) | M:0..1 | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| [Lift Activity](../../work/work-effort/work-effort.md) | follows | Lift Plan Version | M:1 | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |

## Lifecycle

The Controlled Document lifecycle applies (Draft, In Review, Approved, Released, Superseded, Withdrawn), with these refinements:

- **Draft → In Review**: the planner has classified the lift and completed the capacity, ground, and clearance checks.
- **In Review → Approved**: every approval the lift classification requires is recorded on this version.
- **Approved → Released**: the pre-lift meeting has confirmed the plan with the crew on the day, and the crane's [Release for Service](../../case/decision/release-for-service.md) covers the planned configuration.
- **Released → Suspended → Released**: conditions leave the plan's limits (wind above the limit, ground softening, a changed crane position); work stops and resumes only when conditions are back inside the limits.
- **Released → Completed**: the lifts it covers are done; terminal.
- **Any → Superseded**: a material change produced a new version.

## Operations

- draft
- classify
- submit
- approve
- reject
- release
- suspend
- resume
- revise
- complete

## Integrity rules

1. A lift is classified **critical** when any of these holds; otherwise it is **standard**. **Default** criteria: the gross load exceeds 75% of the crane's rated capacity at the planned radius and configuration; two or more cranes share the load; personnel are lifted; any part of the crane, load line, or load could come within 20 ft (6 m) of an energized power line up to 350 kV (more for higher voltages); the load passes over occupied buildings, live process equipment, or public access; the crane works from a barge or other floating base or picks and carries the load; or the load's weight is not verified. Organizations commonly add an **engineered** class (above 90% of rated capacity, or ground support that needs an engineer) that requires a qualified engineer's approval.
2. Required approvals by class. **Default:** standard: the lift director or qualified lift planner; critical: also the rental company's lift-planning reviewer and the customer's or site's representative; engineered: also a qualified engineer. Release is refused until every required approval is recorded on the version being released.
3. Gross load is the load weight plus rigging, hook block or overhaul ball, and any deductions the load chart requires (stowed or erected jib, auxiliary head). Percent of rated capacity is gross load divided by the chart capacity at the maximum radius for the exact configuration (boom length, counterweight, outrigger extension, working area over side or over rear). Chart values are taken at the next longer radius and next longer boom length, never interpolated upward. A plan above 100% of rated capacity is refused.
4. A load weight declared by the customer and not verified is planned with a contingency (**default:** 10%), and the lift is critical whatever the resulting percentage.
5. The calculated maximum outrigger or track pressure on the ground, after the mats or supports specified, must not exceed the allowable ground bearing pressure from the [Site Survey](../../location/site/site-assessment.md) or a geotechnical report. Where the allowable pressure is unknown, approval is refused until it is assessed or an engineer specifies the support.
6. The maximum permitted wind speed is taken from the crane manufacturer's load chart or operator's manual for the planned configuration, reduced where the load's wind area or weight-to-area ratio requires it, and recorded with its source. The lift may not start, and must be stopped, while measured wind at the boom tip exceeds it.
7. Where rule 1's power-line distance is reached, the plan records either the utility's confirmation that the line is de-energized and visibly grounded, or the encroachment measures in force (dedicated spotter, warning line, range limiter or proximity alarm, insulating link where used). Release is refused without one of them.
8. A material change to load, weight, radius, configuration, crane position, ground conditions, rigging, crane unit, or crew roles creates a new version that is approved again at its (possibly new) classification. Each [Lift Activity](../../work/work-effort/work-effort.md) records the version it followed.
9. A released plan is valid only for its stated period and crane unit. A lift outside the period, or with a different unit, even of the same model, needs a revision that re-checks the load chart and the unit's Release for Service.
