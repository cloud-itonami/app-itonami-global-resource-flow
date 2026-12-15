import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeKotobaVerification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkedAt: {
      displayName: 'CheckedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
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
    invariantCount: {
      displayName: 'InvariantCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    passedInvariants: {
      displayName: 'PassedInvariants';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: false;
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
    verificationScript: {
      displayName: 'VerificationScript';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Triggers a Kotoba S-form invariant check against a custody record or documentation claims.
   */
  export interface Params {
    readonly checkedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly invariantCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly passedInvariants?: ActionParam.PrimitiveType<'integer'> | null;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationScript: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers a Kotoba S-form invariant check against a custody record or documentation claims.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeKotobaVerification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeKotobaVerification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers a Kotoba S-form invariant check against a custody record or documentation claims.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} checkedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [invariantCount]
 * @param {ActionParam.PrimitiveType<"integer">} [passedInvariants]
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} verificationScript
 */
export interface executeKotobaVerification extends ActionDefinition<executeKotobaVerification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeKotobaVerification';
    description: 'Triggers a Kotoba S-form invariant check against a custody record or documentation claims.';
    displayName: 'Execute Kotoba Verification';
    modifiedEntities: {
      KotobaVerification: {
        created: true;
        modified: false;
      };
    };
    parameters: executeKotobaVerification.ParamsDefinition;
    rid: 'ri.action.execute-kotoba-verification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-kotoba-verification';

    signatures: executeKotobaVerification.Signatures;
  };
  apiName: 'executeKotobaVerification';
  type: 'action';
  unsanitizedApiName: 'execute-kotoba-verification';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeKotobaVerification: executeKotobaVerification = {
  apiName: 'executeKotobaVerification',
  type: 'action',
  unsanitizedApiName: 'execute-kotoba-verification',
  osdkMetadata: $osdkMetadata,
};
