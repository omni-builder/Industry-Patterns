# MDE Industry Patterns

Reusable industry and modeling knowledge for [Method Driven Engineering (MDE)](https://github.com/AI-MDE/mde).

MDE consults this catalog when it elicits the requirements of a new domain or capability, so a proposed model starts closer to what the business needs and asks the questions that matter. See MDE's [industry-patterns feature](https://github.com/AI-MDE/mde/blob/main/method/features/business-requirements/industry-patterns.md).

The industry patterns adapt recurring business concepts inspired by *The Data Model Resource Book, Revised Edition, Volume 2: A Library of Universal Data Models by Industry Types*. This is a derived MDE planning and knowledge resource, not a reproduction of the book.

## Start here

Open the **[Catalog](catalog.md)** and find the kind of business. Each has one self-contained page, organized the way requirements are written:

**Kind of business → Capability → Entity**

with the roles, lifecycles, rules, use cases, and questions with their defaults. When no pattern matches, the catalog says where to start instead. Why it is organized this way: [Industry Model Architecture](docs/industry-model-architecture.md).

## Coherent model

The [canonical model](model/README.md) owns reusable business definitions and behavior. It carries **common models only**, organized as **Subject → Entity**: a subject is an area of reusable business knowledge with one responsibility (Parties and Roles, Agreements, Billing and Payments, Workforce, …). Industries are patterns: they select and explain subjects and name what an application typically adds; the application adds its own concepts. Start with the [Subject index](model/subjects/index.md), or see how the model was [reclassified by subject](docs/subject-reclassification.md).

## Repository areas

```text
catalog.md          the entry point: kinds of business and their capabilities
industry-patterns/  one self-contained page per kind of business
modeling-patterns/  cross-industry requirements patterns bound to canonical concepts
pattern-anatomy.md  what an industry pattern page contains
business-functions/ the canonical list of functions, and the sectors without a pattern
model/              canonical concepts by subject, and reusable requirements
tools/              reference-model import, analysis, and canonical-model validation
docs/               architecture and modeling guidance
sources/            input material: source snapshots (BIAN) and the Workday source model, with licenses and provenance
workbench/          the MDE Workbench's custom views and type descriptions for this catalog
```

Subjects live under `model/subjects/`; each concept has one canonical home. The [sources](sources/README.md) are inputs for analysis, separate from the canonical model.

See [what lives where](docs/industry-model-architecture.md#what-lives-where) for how definitions, industry guidance, and application decisions fit together.

## Browsing in the MDE Workbench

Open this folder as a workspace in the MDE Workbench. Its navigator has three tabs: **Catalog** (the industry and modeling patterns, and the business functions), **Model** (every subject by name, with its entities and requirements) and **Reference** (docs, sources, tools). The home page and the Industry patterns, Modeling patterns, The model and Docs folders open custom views that list their pages with a line on each; the Types, Tags and Graph pages group every page by its type.

- [navigation.yaml](navigation.yaml): the navigator.
- [workbench.json](workbench.json): which folder opens which custom view, the home page, and who may use it from another machine: anyone may read, signed in or not; changing settings or adding notes needs an admin or someone the Access settings name.
- [workbench.config.json](workbench.config.json): the workspace's settings: front matter hidden, the review plugin off (so no Project view and no Review panel; its scopes for the catalog's folders stay, for when it is turned on), no application to run, types described by [workbench/types](workbench/types/).
- [workbench/views](workbench/views/): the custom views, Markdown with `{{list:<type>}}` directives.

The type descriptions are read from the workspace named `industry-patterns`; under another name, change the `metamodel` setting to `<name>/workbench/types`.

## Validation

From the repository root, run:

```bash
node tools/coherent-model/validate.mjs
node --test tools/coherent-model/*.test.mjs
```

Validation checks canonical ownership, specialization, bindings, aliases, relationship navigation, and local Markdown links across the repository. Relationships marked `review` remain explicit semantic questions, not validation failures. See the [validator guide](tools/coherent-model/README.md) and [importer tests](tools/reference-model-analyzer/README.md#install).

## Industry patterns

Start with the [Catalog](catalog.md). Each pattern gives the business's capabilities and, for each, its entities with their level, relationships, lifecycles, rules, events, use cases, and questions with a default answer. Full definitions, attributes and operations live in the linked model pages. What a page contains, and each industry's first slice of use cases, is in [Pattern anatomy](pattern-anatomy.md).

- [Cross-industry concepts](industry-patterns/cross-industry.md)
- [Manufacturing](industry-patterns/manufacturing.md)
- [Telecommunications](industry-patterns/telecommunications.md)
- [Professional Services](industry-patterns/professional-services.md)
- [E-Commerce](industry-patterns/e-commerce.md)
- [Health Care](industry-patterns/health-care.md)
- [Insurance](industry-patterns/insurance.md)
- [Financial Services](industry-patterns/financial-services.md)
- [Travel](industry-patterns/travel.md)

### Applied industry extensions

These patterns extend the catalog beyond the original book-derived industry subjects.

- [Physical Therapy Clinic](industry-patterns/physical-therapy-clinic.md)
- [Industrial & Commercial Crane Rental Orchestration](industry-patterns/crane-rental-orchestration.md)
- [Equipment Service and Field Service](industry-patterns/equipment-service.md)
- [Wholesale and Distribution](industry-patterns/wholesale-distribution.md)

### Levels

- **Simple**: the minimum concepts a focused application or a prototype needs.
- **Standard**: normal operational coverage and controls.
- **Enterprise**: organizational, planning, integration, analytics, and governance extensions.

## Modeling patterns

[Modeling patterns](modeling-patterns/catalog.md) capture requirements structures that recur across industries: Case, Assignment, Approval, Decision, Document/Evidence, Lifecycle, SLA, Escalation, Work Queue, Party/Role, Audit/History, Workflow, Recurring Service, and Constraint-Based Scheduling. They are recognized by meaning, not keywords. A pattern's abstract roles are bound to existing domain concepts rather than copied into the model.

- [Modeling pattern catalog](modeling-patterns/catalog.md)
- [Modeling pattern anatomy](modeling-patterns/pattern-anatomy.md)
- [Requirements modeling overview](modeling-patterns/requirements-modeling-overview.md)
- [Recurring Service and Constraint-Based Scheduling](modeling-patterns/service-scheduling.md)
- [Case management reference architecture](modeling-patterns/case-management-architecture.md)
- [Data Migration](modeling-patterns/data-migration.md): converting and migrating legacy data (formerly the Legacy Conversion domain)

## Canonical business behavior

Reusable requirements live in their owning subject. Use cases and workflows reference the same canonical entities as industry selections. Application-specific choices and architecture belong to the actual application.

- [Health Care use cases](model/subjects/care/use-cases/README.md)
- [Health Care workflows](model/subjects/care/workflows/README.md)
- [Requirements registry](model/requirements.json)

## Standalone source models

[Workday source model](sources/workday/README.md) retains Workday's published WWS service inventory and provides an extractor for authorized XLSX and WSDL/XSD source files. It is intentionally separate from the unified MDE model and must not be mistaken for the complete proprietary Workday internals.

## Reference model importer

The [importer and analyzer](tools/reference-model-analyzer/README.md) imports authorized local JSON/CSV, SID-style UML/XMI, and BIAN JSON/CSV/OpenAPI exports. It compares them with the coherent model and produces normalized JSON plus JSON/Markdown reports. Original source concepts, including unmapped types, are preserved; proposed mappings require review.

## MDE use

An MDE agent eliciting requirements:

1. Finds the kind of business in the [Catalog](catalog.md) and reads its pattern, and any modeling patterns the requirements signal.
2. Chooses the level the request needs.
3. Takes the capabilities and entities the business needs at that level, named in the business's own words. A pattern informs the meaning, never the vocabulary. It opens a canonical concept only for attribute-level detail.
4. Turns unanswered questions into open Questions with the pattern's defaults, and checks the model against the anti-patterns.
5. Records in the Domain's `## Industry patterns` section which patterns and levels were used, what was taken, and what was left out.

The resulting specifications remain application-specific and traceable.
