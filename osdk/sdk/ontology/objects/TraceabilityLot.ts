import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { IntakeBatch } from './IntakeBatch.js';
import type { RecallAssessment } from './RecallAssessment.js';
import type { ColdChainUnit } from './ColdChainUnit.js';
import type { ProcessingPhaseRecord } from './ProcessingPhaseRecord.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace TraceabilityLot {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'expiryDate'
    | 'governanceStatus'
    | 'lotCode'
    | 'parentBatchCode'
    | 'processingPhase'
    | 'storageTemperatureCelsius'
    | 'traceable'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly recallAssessments: RecallAssessment.ObjectSet;
    readonly sourceBatch: $SingleLinkAccessor<IntakeBatch>;
    readonly sourcePhase: $SingleLinkAccessor<ProcessingPhaseRecord>;
    readonly storageUnit: $SingleLinkAccessor<ColdChainUnit>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExpiryDate'
     */
    readonly expiryDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LotCode'
     */
    readonly lotCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ParentBatchCode'
     */
    readonly parentBatchCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProcessingPhase'
     */
    readonly processingPhase: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StorageTemperatureCelsius'
     */
    readonly storageTemperatureCelsius: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Traceable'
     */
    readonly traceable: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TraceabilityLot, TraceabilityLot.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TraceabilityLot.Props = keyof TraceabilityLot.Props,
  > = $Osdk.Instance<TraceabilityLot, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TraceabilityLot.Props = keyof TraceabilityLot.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TraceabilityLot extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TraceabilityLot';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TraceabilityLot.ObjectSet;
    props: TraceabilityLot.Props;
    linksType: TraceabilityLot.Links;
    strictProps: TraceabilityLot.StrictProps;
    requiredProps: 'entityId';
    apiName: 'TraceabilityLot';
    description: 'A traceable lot unit within the one-up-one-down traceability chain, linking intake batches to downstream distribution.';
    displayName: 'Traceability Lot';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      recallAssessments: $ObjectMetadata.Link<RecallAssessment, true>;
      sourceBatch: $ObjectMetadata.Link<IntakeBatch, false>;
      sourcePhase: $ObjectMetadata.Link<ProcessingPhaseRecord, false>;
      storageUnit: $ObjectMetadata.Link<ColdChainUnit, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExpiryDate'
       */
      expiryDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LotCode'
       */
      lotCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ParentBatchCode'
       */
      parentBatchCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProcessingPhase'
       */
      processingPhase: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StorageTemperatureCelsius'
       */
      storageTemperatureCelsius: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Traceable'
       */
      traceable: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.TraceabilityLot';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const TraceabilityLot = {
  type: 'object',
  apiName: 'TraceabilityLot',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TraceabilityLot',
  },
} satisfies TraceabilityLot & { internalDoNotUseMetadata: { rid: string } } as TraceabilityLot;
