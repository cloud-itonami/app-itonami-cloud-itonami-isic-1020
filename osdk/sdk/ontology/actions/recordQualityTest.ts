import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordQualityTest {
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
    passed: {
      displayName: 'Passed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    passThreshold: {
      displayName: 'PassThreshold';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    resultValue: {
      displayName: 'ResultValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    testMethod: {
      displayName: 'TestMethod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    testType: {
      displayName: 'TestType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    unitOfMeasure: {
      displayName: 'UnitOfMeasure';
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
   * Records a quality or safety test result against a batch, including method, value, and pass/fail determination.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly passed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly passThreshold?: ActionParam.PrimitiveType<'double'> | null;

    readonly resultValue: ActionParam.PrimitiveType<'double'>;

    readonly testMethod: ActionParam.PrimitiveType<'string'>;

    readonly testType: ActionParam.PrimitiveType<'string'>;

    readonly unitOfMeasure?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a quality or safety test result against a batch, including method, value, and pass/fail determination.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordQualityTest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordQualityTest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a quality or safety test result against a batch, including method, value, and pass/fail determination.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [passed]
 * @param {ActionParam.PrimitiveType<"double">} [passThreshold]
 * @param {ActionParam.PrimitiveType<"double">} resultValue
 * @param {ActionParam.PrimitiveType<"string">} testMethod
 * @param {ActionParam.PrimitiveType<"string">} testType
 * @param {ActionParam.PrimitiveType<"string">} [unitOfMeasure]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordQualityTest extends ActionDefinition<recordQualityTest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordQualityTest';
    description: 'Records a quality or safety test result against a batch, including method, value, and pass/fail determination.';
    displayName: 'Record Quality Test';
    modifiedEntities: {
      QualityTestRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordQualityTest.ParamsDefinition;
    rid: 'ri.action.record-quality-test';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-quality-test';

    signatures: recordQualityTest.Signatures;
  };
  apiName: 'recordQualityTest';
  type: 'action';
  unsanitizedApiName: 'record-quality-test';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordQualityTest: recordQualityTest = {
  apiName: 'recordQualityTest',
  type: 'action',
  unsanitizedApiName: 'record-quality-test',
  osdkMetadata: $osdkMetadata,
};
