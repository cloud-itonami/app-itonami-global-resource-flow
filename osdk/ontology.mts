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
  description: "Common governed interface for cloud-itonami/app-itonami-global-resource-flow under ADR-2608130100 and ADR-0093.",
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

export const objResourceFlowApplication = defineObject({
  apiName: "ResourceFlowApplication",
  displayName: "Resource Flow Application",
  pluralDisplayName: "Resource Flow Applications",
  description: "A top-level application artifact within the Itonami monorepo that declares its resource-flow domain and ISIC classification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    blueprintId: str(),
    isicRev5Code: str(),
    domainSlug: str(),
    boundary: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCustodyRecord = defineObject({
  apiName: "CustodyRecord",
  displayName: "Custody Record",
  pluralDisplayName: "Custody Records",
  description: "An immutable record tracking the provenance and custody chain of a file or artifact extracted from the monorepo.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceCommit: str(),
    sourcePath: str(),
    byteCount: int(),
    fileCount: int(),
    verifiedAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaVerification = defineObject({
  apiName: "KotobaVerification",
  displayName: "Kotoba Verification",
  pluralDisplayName: "Kotoba Verifications",
  description: "A Kotoba S-form verification run that checks invariants such as custody integrity or documentation claims.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    verificationScript: str(),
    status: str(),
    checkedAt: ts(),
    invariantCount: int(),
    passedInvariants: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAppViewDeployment = defineObject({
  apiName: "AppViewDeployment",
  displayName: "App View Deployment",
  pluralDisplayName: "App View Deployments",
  description: "A deployment unit representing the Svelte-based frontend view for a global UI application.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    viewId: str(),
    framework: str(),
    buildTool: str(),
    isDeployed: bool(),
    lastBuildAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationProvenance = defineObject({
  apiName: "MigrationProvenance",
  displayName: "Migration Provenance",
  pluralDisplayName: "Migration Provenances",
  description: "A record documenting the extraction or migration of files from one repository path to another.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceRepo: str(),
    sourceCommit: str(),
    sourcePath: str(),
    targetPath: str(),
    migratedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBlueprintDefinition = defineObject({
  apiName: "BlueprintDefinition",
  displayName: "Blueprint Definition",
  pluralDisplayName: "Blueprint Definitions",
  description: "An EDN blueprint that declares domain classification, ISIC code, and resource-flow metadata for an application.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    blueprintId: str(),
    blueprintName: str(),
    isicRev5Code: str(),
    domainKeyword: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkApplicationHasCustodyRecord = defineLink({
  apiName: "applicationHasCustodyRecord",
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

export const linkCustodyRecordVerifiedBy = defineLink({
  apiName: "custodyRecordVerifiedBy",
  one: {
    object: objCustodyRecord,
    metadata: {
      apiName: "verifications",
      displayName: "verifications",
      pluralDisplayName: "verifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaVerification,
    metadata: {
      apiName: "verifiedRecord",
      displayName: "verifiedRecord",
      pluralDisplayName: "verifiedRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkApplicationContainsAppView = defineLink({
  apiName: "applicationContainsAppView",
  one: {
    object: objResourceFlowApplication,
    metadata: {
      apiName: "appViews",
      displayName: "appViews",
      pluralDisplayName: "appViews",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppViewDeployment,
    metadata: {
      apiName: "parentApplication",
      displayName: "parentApplication",
      pluralDisplayName: "parentApplication",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigrationProvenanceForApplication = defineLink({
  apiName: "migrationProvenanceForApplication",
  one: {
    object: objMigrationProvenance,
    metadata: {
      apiName: "migratedApplications",
      displayName: "migratedApplications",
      pluralDisplayName: "migratedApplications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResourceFlowApplication,
    metadata: {
      apiName: "migrationRecord",
      displayName: "migrationRecord",
      pluralDisplayName: "migrationRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBlueprintDefinesApplication = defineLink({
  apiName: "blueprintDefinesApplication",
  one: {
    object: objBlueprintDefinition,
    metadata: {
      apiName: "definedApplications",
      displayName: "definedApplications",
      pluralDisplayName: "definedApplications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResourceFlowApplication,
    metadata: {
      apiName: "governingBlueprint",
      displayName: "governingBlueprint",
      pluralDisplayName: "governingBlueprint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterResourceFlowApplication = defineCreateObjectAction({
  objectType: objResourceFlowApplication,
  apiName: "register-resource-flow-application",
  displayName: "Register Resource Flow Application",
  description: "Registers a new application artifact with its blueprint ID, ISIC classification, and domain boundary.",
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
  description: "Runs the verify-custody.kotoba script to confirm byte-identical extraction and sets isVerified accordingly.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceCommit: reqStr(),
    sourcePath: reqStr(),
    byteCount: reqInt(),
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
  description: "Triggers a Kotoba S-form invariant check against a custody record or documentation claims.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    verificationScript: reqStr(),
    status: reqStr(),
    checkedAt: reqTs(),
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
  description: "Marks an App View Deployment as deployed and records the last build timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    viewId: reqStr(),
    framework: reqStr(),
    buildTool: reqStr(),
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
  description: "Logs a file extraction or migration event from a source repository path to the target repository.",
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
