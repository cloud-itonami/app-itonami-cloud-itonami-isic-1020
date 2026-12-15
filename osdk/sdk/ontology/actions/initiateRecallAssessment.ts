import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateRecallAssessment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    affectedLotCount: {
      displayName: 'AffectedLotCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    assessedAt: {
      displayName: 'AssessedAt';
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
    governorApproved: {
      displayName: 'GovernorApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    recallRequired: {
      displayName: 'RecallRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    riskClassification: {
      displayName: 'RiskClassification';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    triggerEvent: {
      displayName: 'TriggerEvent';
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
   * Creates a new recall assessment triggered by a quality failure, complaint, or regulatory notice, requiring governor approval.
   */
  export interface Params {
    readonly affectedLotCount: ActionParam.PrimitiveType<'integer'>;

    readonly assessedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly recallRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly riskClassification: ActionParam.PrimitiveType<'string'>;

    readonly triggerEvent: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new recall assessment triggered by a quality failure, complaint, or regulatory notice, requiring governor approval.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateRecallAssessment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateRecallAssessment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new recall assessment triggered by a quality failure, complaint, or regulatory notice, requiring governor approval.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} affectedLotCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [assessedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [governorApproved]
 * @param {ActionParam.PrimitiveType<"boolean">} [recallRequired]
 * @param {ActionParam.PrimitiveType<"string">} riskClassification
 * @param {ActionParam.PrimitiveType<"string">} triggerEvent
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateRecallAssessment extends ActionDefinition<initiateRecallAssessment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateRecallAssessment';
    description: 'Creates a new recall assessment triggered by a quality failure, complaint, or regulatory notice, requiring governor approval.';
    displayName: 'Initiate Recall Assessment';
    modifiedEntities: {
      RecallAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateRecallAssessment.ParamsDefinition;
    rid: 'ri.action.initiate-recall-assessment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-recall-assessment';

    signatures: initiateRecallAssessment.Signatures;
  };
  apiName: 'initiateRecallAssessment';
  type: 'action';
  unsanitizedApiName: 'initiate-recall-assessment';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateRecallAssessment: initiateRecallAssessment = {
  apiName: 'initiateRecallAssessment',
  type: 'action',
  unsanitizedApiName: 'initiate-recall-assessment',
  osdkMetadata: $osdkMetadata,
};
