export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kenbun" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kenbun-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kenbunbugtriage" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKenbun" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kenbun Triage Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the kenbun (検分) bug-report triage runtime that classifies human and AI-submitted findings as admitted, rejected, or undecidable based on evidence sufficiency." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kenbun-bug-triage-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Finding": "findingId",
  "Evidence": "evidenceId",
  "TriageDecision": "decisionId",
  "IntakeBatch": "batchId",
  "DedupeRecord": "dedupeId",
  "CreditRecord": "creditId"
} as const;
export const ACTION_BINDINGS = {
  "admit-batch": {
    "objectType": "IntakeBatch",
    "primaryKey": "batchId"
  },
  "classify-finding": {
    "objectType": "TriageDecision",
    "primaryKey": "decisionId"
  },
  "check-deduplication": {
    "objectType": "DedupeRecord",
    "primaryKey": "dedupeId"
  },
  "issue-credit": {
    "objectType": "CreditRecord",
    "primaryKey": "creditId"
  },
  "capture-evidence": {
    "objectType": "Evidence",
    "primaryKey": "evidenceId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
