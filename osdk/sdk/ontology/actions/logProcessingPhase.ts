import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logProcessingPhase {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accidentFree: {
      displayName: 'AccidentFree';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: true;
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
    phaseName: {
      displayName: 'PhaseName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    robotFleetId: {
      displayName: 'RobotFleetId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    throughputUnitsPerHour: {
      displayName: 'ThroughputUnitsPerHour';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Logs a completed robotic processing phase including throughput, timing, and accident-free verification.
   */
  export interface Params {
    readonly accidentFree?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly phaseName: ActionParam.PrimitiveType<'string'>;

    readonly robotFleetId: ActionParam.PrimitiveType<'string'>;

    readonly startedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly throughputUnitsPerHour?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a completed robotic processing phase including throughput, timing, and accident-free verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logProcessingPhase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logProcessingPhase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a completed robotic processing phase including throughput, timing, and accident-free verification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [accidentFree]
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} phaseName
 * @param {ActionParam.PrimitiveType<"string">} robotFleetId
 * @param {ActionParam.PrimitiveType<"timestamp">} startedAt
 * @param {ActionParam.PrimitiveType<"double">} [throughputUnitsPerHour]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logProcessingPhase extends ActionDefinition<logProcessingPhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logProcessingPhase';
    description: 'Logs a completed robotic processing phase including throughput, timing, and accident-free verification.';
    displayName: 'Log Processing Phase';
    modifiedEntities: {
      ProcessingPhaseRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logProcessingPhase.ParamsDefinition;
    rid: 'ri.action.log-processing-phase';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-processing-phase';

    signatures: logProcessingPhase.Signatures;
  };
  apiName: 'logProcessingPhase';
  type: 'action';
  unsanitizedApiName: 'log-processing-phase';
  osdkMetadata: typeof $osdkMetadata;
}

export const logProcessingPhase: logProcessingPhase = {
  apiName: 'logProcessingPhase',
  type: 'action',
  unsanitizedApiName: 'log-processing-phase',
  osdkMetadata: $osdkMetadata,
};
