import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-kenbun under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objFinding = defineObject({
  apiName: "Finding",
  displayName: "Finding (検分対象)",
  pluralDisplayName: "Finding (検分対象)s",
  description: "A submitted bug report or claim awaiting triage classification.",
  primaryKeyPropertyApiName: "findingId",
  titlePropertyApiName: "findingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    findingId: str(),
    title: str(),
    body: str(),
    reporterType: str(),
    submittedAt: ts(),
    severityGuess: str(),
    batchId: str(),
    dedupeId: str(),
    creditId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEvidence = defineObject({
  apiName: "Evidence",
  displayName: "Evidence (証拠)",
  pluralDisplayName: "Evidence (証拠)s",
  description: "Reproducible artifact or observation attached to a finding to support or refute the claim.",
  primaryKeyPropertyApiName: "evidenceId",
  titlePropertyApiName: "evidenceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    evidenceId: str(),
    sourceFindingId: str(),
    reproductionSteps: str(),
    observedBehavior: str(),
    expectedBehavior: str(),
    isReproducible: bool(),
    capturedAt: ts(),
    findingId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTriageDecision = defineObject({
  apiName: "TriageDecision",
  displayName: "Triage Decision (判定)",
  pluralDisplayName: "Triage Decision (判定)s",
  description: "The three-valued classification outcome for a finding: admitted, rejected, or undecidable.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    findingId: str(),
    verdict: str(),
    rationale: str(),
    decidedAt: ts(),
    confidence: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIntakeBatch = defineObject({
  apiName: "IntakeBatch",
  displayName: "Intake Batch (受理バッチ)",
  pluralDisplayName: "Intake Batch (受理バッチ)s",
  description: "A batch of findings submitted together for triage processing, tracking per-verdict counts.",
  primaryKeyPropertyApiName: "batchId",
  titlePropertyApiName: "batchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchId: str(),
    admittedCount: int(),
    rejectedCount: int(),
    undecidableCount: int(),
    processedAt: ts(),
    isComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDedupeRecord = defineObject({
  apiName: "DedupeRecord",
  displayName: "Dedupe Record (重複排除記録)",
  pluralDisplayName: "Dedupe Record (重複排除記録)s",
  description: "Record tracking whether a finding has been identified as a duplicate of a prior finding.",
  primaryKeyPropertyApiName: "dedupeId",
  titlePropertyApiName: "dedupeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    dedupeId: str(),
    candidateFindingId: str(),
    canonicalFindingId: str(),
    similarityScore: dbl(),
    isDuplicate: bool(),
    checkedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCreditRecord = defineObject({
  apiName: "CreditRecord",
  displayName: "Credit Record (報奨記録)",
  pluralDisplayName: "Credit Record (報奨記録)s",
  description: "Record of credit or reward issued to a reporter for a finding that was admitted.",
  primaryKeyPropertyApiName: "creditId",
  titlePropertyApiName: "creditId",
  implementsInterfaces: interfaceMapping,
  properties: {
    creditId: str(),
    findingId: str(),
    reporterType: str(),
    creditAmount: int(),
    issuedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkFindingHasEvidence = defineLink({
  apiName: "findingHasEvidence",
  one: {
    object: objFinding,
    metadata: {
      apiName: "evidenceRecords",
      displayName: "evidenceRecords",
      pluralDisplayName: "evidenceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEvidence,
    metadata: {
      apiName: "parentFinding",
      displayName: "parentFinding",
      pluralDisplayName: "parentFinding",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "findingId",
});

export const linkFindingHasDecision = defineLink({
  apiName: "findingHasDecision",
  one: {
    object: objFinding,
    metadata: {
      apiName: "triageDecisions",
      displayName: "triageDecisions",
      pluralDisplayName: "triageDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTriageDecision,
    metadata: {
      apiName: "parentFinding",
      displayName: "parentFinding",
      pluralDisplayName: "parentFinding",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "findingId",
});

export const linkIntakeBatchContainsFinding = defineLink({
  apiName: "intakeBatchContainsFinding",
  one: {
    object: objIntakeBatch,
    metadata: {
      apiName: "batchFindings",
      displayName: "batchFindings",
      pluralDisplayName: "batchFindings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFinding,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkDedupeLinksFindings = defineLink({
  apiName: "dedupeLinksFindings",
  one: {
    object: objDedupeRecord,
    metadata: {
      apiName: "linkedFindings",
      displayName: "linkedFindings",
      pluralDisplayName: "linkedFindings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFinding,
    metadata: {
      apiName: "parentDedupeRecord",
      displayName: "parentDedupeRecord",
      pluralDisplayName: "parentDedupeRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "dedupeId",
});

export const linkCreditForFinding = defineLink({
  apiName: "creditForFinding",
  one: {
    object: objCreditRecord,
    metadata: {
      apiName: "creditedFindings",
      displayName: "creditedFindings",
      pluralDisplayName: "creditedFindings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFinding,
    metadata: {
      apiName: "parentCreditRecord",
      displayName: "parentCreditRecord",
      pluralDisplayName: "parentCreditRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "creditId",
});

export const actionAdmitBatch = defineCreateObjectAction({
  objectType: objIntakeBatch,
  apiName: "admit-batch",
  displayName: "Admit Batch",
  description: "Process an intake batch and return separate counts for admitted, rejected, and undecidable verdicts. Never returns a single boolean.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    admittedCount: reqInt(),
    rejectedCount: reqInt(),
    undecidableCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionClassifyFinding = defineCreateObjectAction({
  objectType: objTriageDecision,
  apiName: "classify-finding",
  displayName: "Classify Finding",
  description: "Render a three-valued triage decision for a finding based on attached evidence sufficiency.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    findingId: reqStr(),
    verdict: reqStr(),
    rationale: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCheckDeduplication = defineCreateObjectAction({
  objectType: objDedupeRecord,
  apiName: "check-deduplication",
  displayName: "Check Deduplication",
  description: "Compare a finding against existing findings and record whether it is a duplicate.",
  status: "active",
  parameterConfiguration: {
    dedupeId: reqStr(),
    candidateFindingId: reqStr(),
    canonicalFindingId: reqStr(),
    similarityScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueCredit = defineCreateObjectAction({
  objectType: objCreditRecord,
  apiName: "issue-credit",
  displayName: "Issue Credit",
  description: "Issue credit to a reporter whose finding was admitted during triage.",
  status: "active",
  parameterConfiguration: {
    creditId: reqStr(),
    findingId: reqStr(),
    reporterType: reqStr(),
    creditAmount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCaptureEvidence = defineCreateObjectAction({
  objectType: objEvidence,
  apiName: "capture-evidence",
  displayName: "Capture Evidence",
  description: "Attach a new evidence record to a finding with reproduction details.",
  status: "active",
  parameterConfiguration: {
    evidenceId: reqStr(),
    sourceFindingId: reqStr(),
    reproductionSteps: reqStr(),
    observedBehavior: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
