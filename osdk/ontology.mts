import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objIntakeBatch = defineObject({
  apiName: "IntakeBatch",
  displayName: "Intake Batch",
  pluralDisplayName: "Intake Batchs",
  description: "A batch of bug reports submitted by human or AI reporters awaiting triage classification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    submittedAt: ts(),
    reporterType: str(),
    sourceSystem: str(),
    totalFindings: int(),
    isComplete: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFinding = defineObject({
  apiName: "Finding",
  displayName: "Finding",
  pluralDisplayName: "Findings",
  description: "An individual bug report or claim submitted for triage, which may be a genuine defect or an unverified assertion.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    description: str(),
    severity: str(),
    reproducibilityScore: dbl(),
    submittedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEvidence = defineObject({
  apiName: "Evidence",
  displayName: "Evidence",
  pluralDisplayName: "Evidences",
  description: "Captured proof material that supports or refutes a finding's validity during triage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    capturedAt: ts(),
    evidenceType: str(),
    isVerified: bool(),
    confidence: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTriageDecision = defineObject({
  apiName: "TriageDecision",
  displayName: "Triage Decision",
  pluralDisplayName: "Triage Decisions",
  description: "The three-valued classification outcome for a finding: admitted, rejected, or undecidable.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    verdict: str(),
    decidedAt: ts(),
    rationale: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDedupeRecord = defineObject({
  apiName: "DedupeRecord",
  displayName: "Deduplication Record",
  pluralDisplayName: "Deduplication Records",
  description: "A record tracking whether a finding has been identified as a duplicate of another finding.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    canonicalFindingId: str(),
    duplicateFindingId: str(),
    similarityScore: dbl(),
    checkedAt: ts(),
    isDuplicate: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCreditRecord = defineObject({
  apiName: "CreditRecord",
  displayName: "Credit Record",
  pluralDisplayName: "Credit Records",
  description: "A record of reward or credit issued to a reporter whose finding was admitted through triage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reporterId: str(),
    creditAmount: dbl(),
    issuedAt: ts(),
    isRevoked: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkContainsFinding = defineLink({
  apiName: "containsFinding",
  one: {
    object: objIntakeBatch,
    metadata: {
      apiName: "findings",
      displayName: "findings",
      pluralDisplayName: "findings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFinding,
    metadata: {
      apiName: "intakeBatch",
      displayName: "intakeBatch",
      pluralDisplayName: "intakeBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSupportsFinding = defineLink({
  apiName: "supportsFinding",
  one: {
    object: objEvidence,
    metadata: {
      apiName: "supportedFindings",
      displayName: "supportedFindings",
      pluralDisplayName: "supportedFindings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFinding,
    metadata: {
      apiName: "evidenceRecords",
      displayName: "evidenceRecords",
      pluralDisplayName: "evidenceRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkResolvesFinding = defineLink({
  apiName: "resolvesFinding",
  one: {
    object: objTriageDecision,
    metadata: {
      apiName: "resolvedFindings",
      displayName: "resolvedFindings",
      pluralDisplayName: "resolvedFindings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFinding,
    metadata: {
      apiName: "triageDecisions",
      displayName: "triageDecisions",
      pluralDisplayName: "triageDecisions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFlagsDuplicate = defineLink({
  apiName: "flagsDuplicate",
  one: {
    object: objDedupeRecord,
    metadata: {
      apiName: "flaggedFindings",
      displayName: "flaggedFindings",
      pluralDisplayName: "flaggedFindings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFinding,
    metadata: {
      apiName: "dedupeRecords",
      displayName: "dedupeRecords",
      pluralDisplayName: "dedupeRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAwardsCredit = defineLink({
  apiName: "awardsCredit",
  one: {
    object: objTriageDecision,
    metadata: {
      apiName: "creditRecords",
      displayName: "creditRecords",
      pluralDisplayName: "creditRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCreditRecord,
    metadata: {
      apiName: "triageDecisions",
      displayName: "triageDecisions",
      pluralDisplayName: "triageDecisions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kenbunBugTriageToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kenbunBugTriageGovernedRecords",
      displayName: "kenbunBugTriageGovernedRecords",
      pluralDisplayName: "kenbunBugTriageGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIntakeBatch,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kenbunBugTriageToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kenbunBugTriageDomainItems",
      displayName: "kenbunBugTriageDomainItems",
      pluralDisplayName: "kenbunBugTriageDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIntakeBatch,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionAdmitBatch = defineCreateObjectAction({
  objectType: objIntakeBatch,
  apiName: "admit-batch",
  displayName: "Admit Batch",
  description: "Processes an intake batch and returns separate counts for admitted, rejected, and undecidable findings without collapsing them into a single boolean.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    submittedAt: reqTs(),
    reporterType: reqStr(),
    sourceSystem: reqStr(),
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
  description: "Records new evidence material linked to a finding, computing a validation digest for integrity binding.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    capturedAt: reqTs(),
    evidenceType: reqStr(),
    isVerified: reqBool(),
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
  description: "Applies the three-valued triage logic to a finding, producing an admitted, rejected, or undecidable verdict based on evidence sufficiency.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    verdict: reqStr(),
    decidedAt: reqTs(),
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
  description: "Compares a finding against existing findings to detect duplicates and records the similarity assessment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    canonicalFindingId: reqStr(),
    duplicateFindingId: reqStr(),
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
  description: "Issues reward credit to a reporter whose finding has been admitted through triage.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reporterId: reqStr(),
    creditAmount: reqDbl(),
    issuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
