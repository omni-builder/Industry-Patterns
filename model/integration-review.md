# Integration review

The initial integration mapped 568 detailed definition occurrences into 543 canonical concept pages across 23 Domains; the [small-business service additions](small-business-services-gap-review.md) brought the manifest to 553 concepts. The [reclassification by subject](../docs/subject-reclassification.md) merged them into 378 concepts in 24 subjects; the [Wholesale and Distribution](../industry-patterns/wholesale-distribution.md) pattern added 18, for the current 396.

Preserved every migrated definition, attribute list, inline rule, and example in its canonical page. Original industry narratives, lifecycle descriptions, events, baseline rule sections, and variants remain in the pattern views.

## Relationship review

Of 737 table relationships, 690 have both endpoints resolved. The following 47 retain source expressions for review: an endpoint that names a qualifier, a choice of concepts, or a concept the model does not define. They are decided by the application that uses the pattern, not collapsed or invented here. Non-table diagrams and prose relationships remain in their source pattern; they are not counted in this table registry.

| Pattern | Source expression | Role | Target expression | Cardinality |
|---|---|---|---|---|
| [crane-rental-orchestration](../industry-patterns/crane-rental-orchestration.md) | Lift Request | contains | Load Requirement | 1:M |
| [crane-rental-orchestration](../industry-patterns/crane-rental-orchestration.md) | Lift Plan | references | Load Requirement | M:M |
| [crane-rental-orchestration](../industry-patterns/crane-rental-orchestration.md) | Lift Plan | supported by | Capacity Evidence | 1:M |
| [crane-rental-orchestration](../industry-patterns/crane-rental-orchestration.md) | Dispatch Plan | contains | Transport Movement | 1:M |
| [crane-rental-orchestration](../industry-patterns/crane-rental-orchestration.md) | Lift Activity | records | Operational Observation | 1:M |
| [cross-industry](../industry-patterns/cross-industry.md) | Business subject | records | Status History | 1:M |
| [e-commerce](../industry-patterns/e-commerce.md) | Order | uses | Order Address | 1:M |
| [health-care](../industry-patterns/health-care.md) | Schedule | allocates availability for | Provider, Service, or Location | M:1 |
| [health-care](../industry-patterns/health-care.md) | Provenance | describes | Clinical or administrative record | M:1 |
| [data-migration](../modeling-patterns/data-migration.md) | System | provides | Source Dataset | 1:M |
| [data-migration](../modeling-patterns/data-migration.md) | Source Dataset | contains | Source Entity | 1:M |
| [data-migration](../modeling-patterns/data-migration.md) | Source Entity | defines | Source Field | 1:M |
| [data-migration](../modeling-patterns/data-migration.md) | Source Entity | contains | Source Record | 1:M |
| [data-migration](../modeling-patterns/data-migration.md) | Canonical Concept | defines | Canonical Attribute | 1:M |
| [data-migration](../modeling-patterns/data-migration.md) | Target Store | contains | Target Record | 1:M |
| [data-migration](../modeling-patterns/data-migration.md) | Source Record | corresponds through | Record Link | 1:M |
| [data-migration](../modeling-patterns/data-migration.md) | Target Record or Golden Record | corresponds through | Record Link | 1:M |
| [data-migration](../modeling-patterns/data-migration.md) | Mapping Specification | contains | Field Mapping | 1:M |
| [data-migration](../modeling-patterns/data-migration.md) | Field Mapping | reads | Source Field | M:M |
| [data-migration](../modeling-patterns/data-migration.md) | Field Mapping | writes | Canonical Attribute | M:1 |
| [data-migration](../modeling-patterns/data-migration.md) | Field Mapping | uses | Transformation Rule or Value Mapping | M:M |
| [data-migration](../modeling-patterns/data-migration.md) | Data Profile | describes | Dataset, Entity, or Field | M:1 |
| [data-migration](../modeling-patterns/data-migration.md) | Migration Plan | contains | Migration Wave | 1:M |
| [data-migration](../modeling-patterns/data-migration.md) | Migration Wave | executes through | Migration Batch | 1:M |
| [data-migration](../modeling-patterns/data-migration.md) | Migration Batch | contains | Migration Item | 1:M |
| [data-migration](../modeling-patterns/data-migration.md) | Migration Item | reads | Source Record | M:1 |
| [data-migration](../modeling-patterns/data-migration.md) | Migration Item | creates or updates | Target Record | M:0..M |
| [data-migration](../modeling-patterns/data-migration.md) | Migration Item | produces | Validation Result or Conversion Error | 1:M |
| [data-migration](../modeling-patterns/data-migration.md) | Exception | is resolved by | Resolution | 1:0..M |
| [data-migration](../modeling-patterns/data-migration.md) | Lineage Record | connects | Source Field and Target Attribute | M:1 each |
| [data-migration](../modeling-patterns/data-migration.md) | Reconciliation | evaluates | Migration Batch or Wave | M:1 |
| [data-migration](../modeling-patterns/data-migration.md) | Synchronization Contract | connects | Publisher System and Consumer System | M:1 each |
| [data-migration](../modeling-patterns/data-migration.md) | Change Capture | may create | Conflict | M:0..M |
| [data-migration](../modeling-patterns/data-migration.md) | Cutover Event | activates | System of Record Assignment | 1:M |
| [data-migration](../modeling-patterns/data-migration.md) | Decommission Plan | preserves | Archive Package | 1:M |
| [physical-therapy-clinic](../industry-patterns/physical-therapy-clinic.md) | Therapy Episode | has | Precaution or Contraindication | 1:0..M |
| [physical-therapy-clinic](../industry-patterns/physical-therapy-clinic.md) | Intervention Delivery | instantiates | Intervention Definition | M:1 |
| [physical-therapy-clinic](../industry-patterns/physical-therapy-clinic.md) | Home Exercise Program | contains | Exercise Prescription | 1:M |
| [physical-therapy-clinic](../industry-patterns/physical-therapy-clinic.md) | Exercise Prescription | references | Exercise Definition | M:1 |
| [physical-therapy-clinic](../industry-patterns/physical-therapy-clinic.md) | Therapy Episode | has | Home Exercise Program | 1:0..M versions |
| [physical-therapy-clinic](../industry-patterns/physical-therapy-clinic.md) | Home Exercise Program | receives | Home Program Activity | 1:M |
| [travel](../industry-patterns/travel.md) | Reservation | contains | Reservation Item | 1:M |
| [travel](../industry-patterns/travel.md) | Reservation Item | holds | Service Instance | M:1 |
| [travel](../industry-patterns/travel.md) | Booking Item | receives | Supplier Confirmation | 1:M |
| [crane-rental-orchestration](../industry-patterns/crane-rental-orchestration.md) | Job Order | records | Operational Delay | 1:M |
| [crane-rental-orchestration](../industry-patterns/crane-rental-orchestration.md) | Job Order | records | Standby Period | 1:M |
| [crane-rental-orchestration](../industry-patterns/crane-rental-orchestration.md) | Job Order | records | Stop-Work Event | 1:M |

## Semantic decisions

- Insurance Claim and Health Care Claim remain distinct. Therapy reuses Health Care Claim with therapy detail.
- Insurance, financial, and telecommunications Settlement retain separate meanings.
- Health Care Schedule and Travel Schedule remain separate concepts.
- Travel Service Instance and Telecommunications Service Instance remain separate concepts.
- Resource Capability is distinct from business Capability. The source term Capability is preserved in the source-aware terminology table.
- Shared Invoice, Invoice Line, Payment, Payment Allocation, Price, Agreement Role, Agreement Term, and Status History have one canonical home with contextual detail.
- Industry concepts specializing shared Product, Order, Work Effort, and similar concepts inherit meaning through explicit specialization references.
- No external reference model was imported during this integration. Unknown source concepts remain available in their original pattern.

## Remaining detail

The catalog still names some future/Enterprise concepts without detailed definitions. These retain their existing status. Canonical integration does not claim that every relationship, lifecycle, event, rule, or capability is already a standalone executable specification. Detailed [Health Care requirements](../industry-patterns/health-care.md) now belong to the canonical domain, indexed in [requirements.json](requirements.json).
