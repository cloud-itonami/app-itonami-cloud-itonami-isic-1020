import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerIntakeBatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchCode: {
      displayName: 'BatchCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    grossWeightKg: {
      displayName: 'GrossWeightKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    netWeightKg: {
      displayName: 'NetWeightKg';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    originPort: {
      displayName: 'OriginPort';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    receivedAt: {
      displayName: 'ReceivedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    species: {
      displayName: 'Species';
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
  };

  /**
   * Registers a new raw seafood intake batch at dock receipt, capturing species, weight, origin, and cold-chain integrity.
   */
  export interface Params {
    readonly batchCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grossWeightKg: ActionParam.PrimitiveType<'double'>;

    readonly netWeightKg?: ActionParam.PrimitiveType<'double'> | null;

    readonly originPort?: ActionParam.PrimitiveType<'string'> | null;

    readonly receivedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly species: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new raw seafood intake batch at dock receipt, capturing species, weight, origin, and cold-chain integrity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerIntakeBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerIntakeBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new raw seafood intake batch at dock receipt, capturing species, weight, origin, and cold-chain integrity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} batchCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} grossWeightKg
 * @param {ActionParam.PrimitiveType<"double">} [netWeightKg]
 * @param {ActionParam.PrimitiveType<"string">} [originPort]
 * @param {ActionParam.PrimitiveType<"timestamp">} [receivedAt]
 * @param {ActionParam.PrimitiveType<"string">} species
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerIntakeBatch extends ActionDefinition<registerIntakeBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerIntakeBatch';
    description: 'Registers a new raw seafood intake batch at dock receipt, capturing species, weight, origin, and cold-chain integrity.';
    displayName: 'Register Intake Batch';
    modifiedEntities: {
      IntakeBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: registerIntakeBatch.ParamsDefinition;
    rid: 'ri.action.register-intake-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-intake-batch';

    signatures: registerIntakeBatch.Signatures;
  };
  apiName: 'registerIntakeBatch';
  type: 'action';
  unsanitizedApiName: 'register-intake-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerIntakeBatch: registerIntakeBatch = {
  apiName: 'registerIntakeBatch',
  type: 'action',
  unsanitizedApiName: 'register-intake-batch',
  osdkMetadata: $osdkMetadata,
};
