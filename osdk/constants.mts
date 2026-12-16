export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kenbun" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kenbun-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kenbunbugtriage" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKenbun" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kenbun (検分) Bug Report Triage Ontology" as const;
export const ONTOLOGY_SUMMARY = "A three-valued decision runtime ontology that classifies human and AI-submitted bug reports as admitted, rejected, or undecidable based on evidence sufficiency." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kenbunBugTriageToRepositoryAnchor",
    "fromObject": "IntakeBatch",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kenbunBugTriageToCanonicalParent",
    "fromObject": "IntakeBatch",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/kenbun-bug-triage-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IntakeBatch": "entityId",
  "Finding": "entityId",
  "Evidence": "entityId",
  "TriageDecision": "entityId",
  "DedupeRecord": "entityId",
  "CreditRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "admit-batch": {
    "objectType": "IntakeBatch",
    "primaryKey": "entityId"
  },
  "capture-evidence": {
    "objectType": "Evidence",
    "primaryKey": "entityId"
  },
  "classify-finding": {
    "objectType": "TriageDecision",
    "primaryKey": "entityId"
  },
  "check-deduplication": {
    "objectType": "DedupeRecord",
    "primaryKey": "entityId"
  },
  "issue-credit": {
    "objectType": "CreditRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
