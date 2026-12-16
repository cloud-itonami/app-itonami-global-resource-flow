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

export const objResourceFlowApplication = defineObject({
  apiName: "ResourceFlowApplication",
  displayName: "Resource Flow Application",
  pluralDisplayName: "Resource Flow Applications",
  description: "A registered resource-flow application extracted or deployed within the global resource-flow platform, identified by its blueprint ID and ISIC classification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    blueprintId: str(),
    isicRev5Code: str(),
    domainSlug: str(),
    registeredAt: ts(),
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

export const objBlueprintDefinition = defineObject({
  apiName: "BlueprintDefinition",
  displayName: "Blueprint Definition",
  pluralDisplayName: "Blueprint Definitions",
  description: "A declarative blueprint specification defining the structure, domain, and ISIC classification for a resource-flow application scaffold.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    blueprintId: str(),
    blueprintName: str(),
    isicRev5Code: str(),
    domainSlug: str(),
    fileCount: int(),
    totalBytes: int(),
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

export const objCustodyRecord = defineObject({
  apiName: "CustodyRecord",
  displayName: "Custody Record",
  pluralDisplayName: "Custody Records",
  description: "An immutable custody chain entry tracking the provenance and integrity of a resource-flow artifact through its lifecycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceCommitHash: str(),
    sourcePath: str(),
    extractionTimestamp: ts(),
    fileCount: int(),
    byteCount: int(),
    custodyChainValid: bool(),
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

export const objKotobaVerification = defineObject({
  apiName: "KotobaVerification",
  displayName: "Kotoba Verification",
  pluralDisplayName: "Kotoba Verifications",
  description: "A Kotoba S-form verification run that validates ontology constraints, custody claims, and documentation assertions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    verificationScript: str(),
    passed: bool(),
    executedAt: ts(),
    assertionCount: int(),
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

export const objMigrationProvenance = defineObject({
  apiName: "MigrationProvenance",
  displayName: "Migration Provenance",
  pluralDisplayName: "Migration Provenances",
  description: "A record of artifact migration from a source monorepo to the target repository, capturing commit, path, and byte-level fidelity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceRepo: str(),
    sourceCommit: str(),
    sourcePath: str(),
    targetRepo: str(),
    migratedAt: ts(),
    byteIdentical: bool(),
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

export const objAppViewDeployment = defineObject({
  apiName: "AppViewDeployment",
  displayName: "App View Deployment",
  pluralDisplayName: "App View Deployments",
  description: "A deployment record for the Svelte-based global UI application view, tracking build artifacts and serving configuration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    deploymentId: str(),
    uiSlug: str(),
    frameworkVersion: str(),
    buildTimestamp: ts(),
    deployed: bool(),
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

export const linkApplicationBlueprint = defineLink({
  apiName: "applicationBlueprint",
  one: {
    object: objResourceFlowApplication,
    metadata: {
      apiName: "blueprintDefinition",
      displayName: "blueprintDefinition",
      pluralDisplayName: "blueprintDefinition",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBlueprintDefinition,
    metadata: {
      apiName: "applications",
      displayName: "applications",
      pluralDisplayName: "applications",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkApplicationCustodyChain = defineLink({
  apiName: "applicationCustodyChain",
  one: {
    object: objResourceFlowApplication,
    metadata: {
      apiName: "custodyRecords",
      displayName: "custodyRecords",
      pluralDisplayName: "custodyRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCustodyRecord,
    metadata: {
      apiName: "application",
      displayName: "application",
      pluralDisplayName: "application",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCustodyMigrationOrigin = defineLink({
  apiName: "custodyMigrationOrigin",
  one: {
    object: objCustodyRecord,
    metadata: {
      apiName: "migrationProvenance",
      displayName: "migrationProvenance",
      pluralDisplayName: "migrationProvenance",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMigrationProvenance,
    metadata: {
      apiName: "custodyRecords",
      displayName: "custodyRecords",
      pluralDisplayName: "custodyRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkApplicationKotobaChecks = defineLink({
  apiName: "applicationKotobaChecks",
  one: {
    object: objResourceFlowApplication,
    metadata: {
      apiName: "kotobaVerifications",
      displayName: "kotobaVerifications",
      pluralDisplayName: "kotobaVerifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaVerification,
    metadata: {
      apiName: "application",
      displayName: "application",
      pluralDisplayName: "application",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBlueprintAppView = defineLink({
  apiName: "blueprintAppView",
  one: {
    object: objBlueprintDefinition,
    metadata: {
      apiName: "appViewDeployments",
      displayName: "appViewDeployments",
      pluralDisplayName: "appViewDeployments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppViewDeployment,
    metadata: {
      apiName: "blueprintDefinition",
      displayName: "blueprintDefinition",
      pluralDisplayName: "blueprintDefinition",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "globalResourceFlowToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "globalResourceFlowGovernedRecords",
      displayName: "globalResourceFlowGovernedRecords",
      pluralDisplayName: "globalResourceFlowGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResourceFlowApplication,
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
  apiName: "globalResourceFlowToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "globalResourceFlowDomainItems",
      displayName: "globalResourceFlowDomainItems",
      pluralDisplayName: "globalResourceFlowDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResourceFlowApplication,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterResourceFlowApplication = defineCreateObjectAction({
  objectType: objResourceFlowApplication,
  apiName: "register-resource-flow-application",
  displayName: "Register Resource Flow Application",
  description: "Registers a new resource-flow application with its blueprint reference, ISIC classification, and initial execution mode.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    blueprintId: reqStr(),
    isicRev5Code: reqStr(),
    domainSlug: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyCustodyChain = defineCreateObjectAction({
  objectType: objCustodyRecord,
  apiName: "verify-custody-chain",
  displayName: "Verify Custody Chain",
  description: "Runs the docs/verify-custody.kotoba script to validate that the custody chain is intact and all files are byte-identical to the source.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceCommitHash: reqStr(),
    sourcePath: reqStr(),
    extractionTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteKotobaVerification = defineCreateObjectAction({
  objectType: objKotobaVerification,
  apiName: "execute-kotoba-verification",
  displayName: "Execute Kotoba Verification",
  description: "Executes a Kotoba S-form verification script against the ontology, recording pass/fail status and assertion counts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    verificationScript: reqStr(),
    passed: reqBool(),
    executedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordMigrationProvenance = defineCreateObjectAction({
  objectType: objMigrationProvenance,
  apiName: "record-migration-provenance",
  displayName: "Record Migration Provenance",
  description: "Records the provenance of an artifact migration from a source monorepo commit to the target repository, capturing path and byte fidelity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceRepo: reqStr(),
    sourceCommit: reqStr(),
    sourcePath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployAppView = defineCreateObjectAction({
  objectType: objAppViewDeployment,
  apiName: "deploy-app-view",
  displayName: "Deploy App View",
  description: "Creates or updates an App View deployment record for the Svelte-based global UI, tracking build artifacts and serving configuration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    deploymentId: reqStr(),
    uiSlug: reqStr(),
    frameworkVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
