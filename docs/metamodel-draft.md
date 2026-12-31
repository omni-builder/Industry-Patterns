---
type: doc
title: "Revised Meta-Model (draft, parked)"
description: "Where the meta-model discussion stood on 2026-12-25: what was agreed, what is proposed, what is open. Not yet applied to the repository."
---

# Revised Meta-Model (draft, parked)

Status: **parked on 2026-12-25, no decision.** Nothing here has been applied to the repository yet. The pages, folders and validator still follow the current model.

**Update, 2026-12-31:** the structure in [Industry Model Architecture](industry-model-architecture.md) has since been applied. It settles these points of this draft; the rest stays open.

- The industry pattern is the starting point, and domains are retired as a catalog type. Sectors without a pattern are in [business-functions/sectors.md](../business-functions/sectors.md).
- `behavior/` is merged into each pattern's page (this draft proposed a folder per pattern with two pages).
- Capabilities are defined by each pattern and name the business functions they answer to. This differs from the draft, where the 18 function groups become the capabilities.
- Roles are on the pattern's page (open question 2). Entities are listed under capabilities (open question 3).

The diagram is slide 2 of the deck "Industry Patterns: meta-model and presentation". Slides 3–13 of that deck still show the old model, with domains.

## Agreed

### Industry pattern is the starting point

- This project has no Business concept. The business is the app's own (its MDE Domain: purpose, scope, capability map).
- An industry pattern is a business model within a sector. Two patterns in one sector differ by their core entity, for example Rental Agreement (Crane Rental) and Work Order (Equipment Service).
- **Cross-industry** is the default starting point. It shows all capabilities and all subjects.
- A pattern may specialize one parent pattern (Health Care → Physical Therapy Clinic).

### Domain is retired as a catalog type

Its jobs move to the industry pattern:

| Domain did | Now |
|---|---|
| list functions per sector (`domains/function-matrix.md`) | the pattern's "emphasizes" links to capabilities and business functions |
| group patterns by sector | a `sector:` tag in the pattern's front matter |
| cover sectors that have no pattern | thin patterns for those 8 sectors |
| carry labels such as Patient Intake | those move into the patterns |

Retiring it also removes a clash with MDE's own Domain concept-type, which is the app's domain.

### Behavior axis: Capability → Business function

- **Capability**, as MDE defines it: "A meaningful business ability or area of responsibility supported by the application" (`mde/method/metamodel/requirements/model/capability.md`).
- The 18 groups in `business-functions/functions.md` become **capabilities**, and the 144 entries become **business functions**.
- Requirements (use cases, workflows, cross-entity rules) sit under a business function.
- Compared with TOGAF, ArchiMate, BIZBOK, APQC and BIAN. BIAN's business areas are a capability hierarchy too.

### Information axis: Subject → Main entity → Entity

- **Subject**: an area of business information with one coherent meaning, meaning the entities that are defined and understood together. It exists to make the model readable, selectable and owned, and it carries no meaning of its own. Each entity has one home subject and may relate to entities in other subjects.
- Agreed: subjects exist to simplify the data model.
- Compared with DMBOK subject areas, Silverston's subject data areas, SID's domain → ABE, and Oracle OFSDF subject areas.
- **Main entity**: today's entity folder, named after its main entity. The term "ABE" is not used.

## Proposed, not decided

### One tree, as a view

```
Industry patterns
└─ <Pattern>                          grouped by its sector: tag; a specialized pattern sits under its parent
   ├─ Capabilities
   │  └─ <Capability>
   │     └─ <Business function>
   │        └─ <Requirement>          use case, workflow, rule
   └─ Subjects
      └─ <Subject>
         └─ <Main entity>
            └─ <Entity filed with it>
```

The tree avoids conflicts in four ways:

- **Each page has one home on disk:**
  - a capability in `business-functions/<capability>/`, and a business function inside its capability's folder;
  - an entity in `model/subjects/<subject>/<main-entity>/`;
  - a pattern in `industry-patterns/`.
- **The tree is a view.** A shared capability or subject appears under every pattern that selects it, and it is the same page each time, never a copy.
- **One parent per level:**
  - a pattern has one sector and at most one parent pattern;
  - a business function has one capability;
  - an entity has one subject and at most one main entity;
  - a requirement has one business function.
- **A pattern selects main entities, not whole subjects.** This keeps Reinsurance Contract and Underwriting Case out of the Physical Therapy Clinic, which today gets them through *Insurance Coverage and Claims*.

### Other proposals

- **Subject splits.** Three subjects have a single main-entity folder: Agreements and Entitlements (14 entities), Quality and Inspection (7) and Classification (3). The proposal:
  - split Agreements into `agreement/` and `entitlement/`;
  - split Quality into `quality-plan/`, `inspection/` and `nonconformance/`;
  - make the validator warn when a subject has fewer than two main entities.
- **Slimmer pattern page.** A pattern page has about 25 sections today, and `industry-patterns/behavior/` repeats its relationships, lifecycles, events and rules. The proposal is one folder per pattern, `industry-patterns/<pattern>/pattern.md` and `behavior.md`.

## Open questions

1. Is the single tree above the right view? This was asked and not answered.
2. Where do roles go?
3. Does a business function link to entities directly, or only through its requirements?
4. Do subjects become information only, with use cases and workflows moving under business functions?
5. How is an entity defined?
6. How do "aligns with" links to external standards (ACORD, SID, BIAN, HL7, ARTS, ISA-95) work?
7. What goes in the thin patterns for the 8 sectors that have none: Construction, Wholesale, Education, Nonprofit Membership, Charity, Religious, Government and Property Management? There are no entities yet for Membership, Dues, Donation, Pledge, Lease or Tenant.

## Gaps found in the current content

- The `physical-therapy-clinic` pattern selects 12 subjects in `model.json`, but not Parties and Roles, even though its text uses Party.
- None of the 15 `workbench/types/*.md` files has the MDE sections Location, Structure and Relationships, and the root README has no `model:` front matter. That is why the Workbench's left tree does not follow the model.

## Once a decision is made

1. Write the concept-type files: industry pattern, capability, business function, subject, main entity, entity and requirement, each with Location, Structure and Relationships.
2. Add `model:` to the root README.
3. Derive the Workbench tree from the types.
4. Move content: retire `domains/`, add `sector:` tags, and split the two subjects.
5. Make the validator check pages against the types.
6. Redo deck slides 3–13.
