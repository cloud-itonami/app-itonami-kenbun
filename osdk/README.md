<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kenbun — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kenbun-v1`
- **Display Name**: Kenbun (検分) Bug Report Triage Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kenbunBugTriageToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kenbunBugTriageToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `IntakeBatch` (PK: `entityId`) — A batch of bug reports submitted by human or AI reporters awaiting triage classification.
- `Finding` (PK: `entityId`) — An individual bug report or claim submitted for triage, which may be a genuine defect or an unverified assertion.
- `Evidence` (PK: `entityId`) — Captured proof material that supports or refutes a finding's validity during triage.
- `TriageDecision` (PK: `entityId`) — The three-valued classification outcome for a finding: admitted, rejected, or undecidable.
- `DedupeRecord` (PK: `entityId`) — A record tracking whether a finding has been identified as a duplicate of another finding.
- `CreditRecord` (PK: `entityId`) — A record of reward or credit issued to a reporter whose finding was admitted through triage.
