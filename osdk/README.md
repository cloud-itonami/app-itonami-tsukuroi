<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-tsukuroi — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-tsukuroi-v1`
- **Display Name**: Tsukuroi Repository Governance
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `tsukuroiGovernanceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `tsukuroiGovernanceToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `PatchProposal` (PK: `entityId`) — A proposed code patch submitted for validation against repository contracts.
- `RemediationMandate` (PK: `entityId`) — A formal mandate issued to remediate identified issues in the repository.
- `ClosureAttestation` (PK: `entityId`) — An attestation confirming that a remediation or patch has been fully closed.
- `SilenTsukuroiReview` (PK: `entityId`) — A review record for the silen (silent) review process in the Tsukuroi repository.
- `RepositoryContract` (PK: `entityId`) — A contract defining the invariants and rules governing the repository structure and behavior.
- `SocialPost` (PK: `entityId`) — A social post entity managed through the Tsukuroi state machine for lifecycle transitions.
