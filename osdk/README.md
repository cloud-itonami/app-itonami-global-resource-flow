<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-global-resource-flow — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-global-resource-flow-v1`
- **Display Name**: Global Resource Flow Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `globalResourceFlowToRepositoryAnchor` -> `gov.RepositoryAnchor`, `globalResourceFlowToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 5 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ResourceFlowApplication` (PK: `entityId`) — A registered resource-flow application extracted or deployed within the global resource-flow platform, identified by its blueprint ID and ISIC classification.
- `BlueprintDefinition` (PK: `entityId`) — A declarative blueprint specification defining the structure, domain, and ISIC classification for a resource-flow application scaffold.
- `CustodyRecord` (PK: `entityId`) — An immutable custody chain entry tracking the provenance and integrity of a resource-flow artifact through its lifecycle.
- `KotobaVerification` (PK: `entityId`) — A Kotoba S-form verification run that validates ontology constraints, custody claims, and documentation assertions.
- `MigrationProvenance` (PK: `entityId`) — A record of artifact migration from a source monorepo to the target repository, capturing commit, path, and byte-level fidelity.
- `AppViewDeployment` (PK: `entityId`) — A deployment record for the Svelte-based global UI application view, tracking build artifacts and serving configuration.
