import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordMigrationProvenance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    migratedAt: {
      displayName: 'MigratedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sourceCommit: {
      displayName: 'SourceCommit';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourcePath: {
      displayName: 'SourcePath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceRepo: {
      displayName: 'SourceRepo';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetPath: {
      displayName: 'TargetPath';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Logs a file extraction or migration event from a source repository path to the target repository.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly migratedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sourceCommit: ActionParam.PrimitiveType<'string'>;

    readonly sourcePath: ActionParam.PrimitiveType<'string'>;

    readonly sourceRepo: ActionParam.PrimitiveType<'string'>;

    readonly targetPath?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a file extraction or migration event from a source repository path to the target repository.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordMigrationProvenance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordMigrationProvenance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a file extraction or migration event from a source repository path to the target repository.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [migratedAt]
 * @param {ActionParam.PrimitiveType<"string">} sourceCommit
 * @param {ActionParam.PrimitiveType<"string">} sourcePath
 * @param {ActionParam.PrimitiveType<"string">} sourceRepo
 * @param {ActionParam.PrimitiveType<"string">} [targetPath]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordMigrationProvenance extends ActionDefinition<recordMigrationProvenance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordMigrationProvenance';
    description: 'Logs a file extraction or migration event from a source repository path to the target repository.';
    displayName: 'Record Migration Provenance';
    modifiedEntities: {
      MigrationProvenance: {
        created: true;
        modified: false;
      };
    };
    parameters: recordMigrationProvenance.ParamsDefinition;
    rid: 'ri.action.record-migration-provenance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-migration-provenance';

    signatures: recordMigrationProvenance.Signatures;
  };
  apiName: 'recordMigrationProvenance';
  type: 'action';
  unsanitizedApiName: 'record-migration-provenance';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordMigrationProvenance: recordMigrationProvenance = {
  apiName: 'recordMigrationProvenance',
  type: 'action',
  unsanitizedApiName: 'record-migration-provenance',
  osdkMetadata: $osdkMetadata,
};
