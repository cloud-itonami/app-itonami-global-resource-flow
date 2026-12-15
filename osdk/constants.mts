export const REPO_FULL_NAME = "cloud-itonami/app-itonami-global-resource-flow" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-global-resource-flow-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.globalresourceflow" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiGlobalResourceFlow" as const;
export const ONTOLOGY_DISPLAY_NAME = "Global Resource Flow" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking global software resource allocations, custody chains, and application lifecycle across the Itonami monorepo ecosystem." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/global-resource-flow-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ResourceFlowApplication": "entityId",
  "CustodyRecord": "entityId",
  "KotobaVerification": "entityId",
  "AppViewDeployment": "entityId",
  "MigrationProvenance": "entityId",
  "BlueprintDefinition": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-resource-flow-application": {
    "objectType": "ResourceFlowApplication",
    "primaryKey": "entityId"
  },
  "verify-custody-chain": {
    "objectType": "CustodyRecord",
    "primaryKey": "entityId"
  },
  "execute-kotoba-verification": {
    "objectType": "KotobaVerification",
    "primaryKey": "entityId"
  },
  "deploy-app-view": {
    "objectType": "AppViewDeployment",
    "primaryKey": "entityId"
  },
  "record-migration-provenance": {
    "objectType": "MigrationProvenance",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
