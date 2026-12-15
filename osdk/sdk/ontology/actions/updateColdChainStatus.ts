import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateColdChainStatus {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capacityKg: {
      displayName: 'CapacityKg';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentTemperatureCelsius: {
      displayName: 'CurrentTemperatureCelsius';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    occupiedKg: {
      displayName: 'OccupiedKg';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    setpointTemperatureCelsius: {
      displayName: 'SetpointTemperatureCelsius';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    unitId: {
      displayName: 'UnitId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    unitType: {
      displayName: 'UnitType';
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
   * Updates the current temperature, load, and alarm state of a cold-chain storage or transport unit.
   */
  export interface Params {
    readonly capacityKg?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentTemperatureCelsius: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly occupiedKg?: ActionParam.PrimitiveType<'double'> | null;

    readonly setpointTemperatureCelsius?: ActionParam.PrimitiveType<'double'> | null;

    readonly unitId: ActionParam.PrimitiveType<'string'>;

    readonly unitType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the current temperature, load, and alarm state of a cold-chain storage or transport unit.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateColdChainStatus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateColdChainStatus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the current temperature, load, and alarm state of a cold-chain storage or transport unit.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [capacityKg]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} currentTemperatureCelsius
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [occupiedKg]
 * @param {ActionParam.PrimitiveType<"double">} [setpointTemperatureCelsius]
 * @param {ActionParam.PrimitiveType<"string">} unitId
 * @param {ActionParam.PrimitiveType<"string">} unitType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateColdChainStatus extends ActionDefinition<updateColdChainStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateColdChainStatus';
    description: 'Updates the current temperature, load, and alarm state of a cold-chain storage or transport unit.';
    displayName: 'Update Cold Chain Status';
    modifiedEntities: {
      ColdChainUnit: {
        created: true;
        modified: false;
      };
    };
    parameters: updateColdChainStatus.ParamsDefinition;
    rid: 'ri.action.update-cold-chain-status';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-cold-chain-status';

    signatures: updateColdChainStatus.Signatures;
  };
  apiName: 'updateColdChainStatus';
  type: 'action';
  unsanitizedApiName: 'update-cold-chain-status';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateColdChainStatus: updateColdChainStatus = {
  apiName: 'updateColdChainStatus',
  type: 'action',
  unsanitizedApiName: 'update-cold-chain-status',
  osdkMetadata: $osdkMetadata,
};
