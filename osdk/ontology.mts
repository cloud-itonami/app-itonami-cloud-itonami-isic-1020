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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-1020 under ADR-2608130100 and ADR-0093.",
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

export const objIntakeBatch = defineObject({
  apiName: "IntakeBatch",
  displayName: "Intake Batch",
  pluralDisplayName: "Intake Batchs",
  description: "A single batch of raw seafood material received at the processing facility, tracked from dock to first processing phase.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    batchCode: str(),
    species: str(),
    grossWeightKg: dbl(),
    netWeightKg: dbl(),
    originPort: str(),
    receivedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualityTestRecord = defineObject({
  apiName: "QualityTestRecord",
  displayName: "Quality Test Record",
  pluralDisplayName: "Quality Test Records",
  description: "A single quality or safety test performed on a batch or sub-lot during processing, including results and pass/fail determination.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    testType: str(),
    testMethod: str(),
    resultValue: dbl(),
    unitOfMeasure: str(),
    passThreshold: dbl(),
    passed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTraceabilityLot = defineObject({
  apiName: "TraceabilityLot",
  displayName: "Traceability Lot",
  pluralDisplayName: "Traceability Lots",
  description: "A traceable lot unit within the one-up-one-down traceability chain, linking intake batches to downstream distribution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lotCode: str(),
    parentBatchCode: str(),
    processingPhase: str(),
    expiryDate: ts(),
    storageTemperatureCelsius: dbl(),
    traceable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRecallAssessment = defineObject({
  apiName: "RecallAssessment",
  displayName: "Recall Assessment",
  pluralDisplayName: "Recall Assessments",
  description: "An assessment record evaluating whether a product lot requires a recall action, including risk classification and scope determination.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    triggerEvent: str(),
    riskClassification: str(),
    affectedLotCount: int(),
    recallRequired: bool(),
    assessedAt: ts(),
    governorApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objColdChainUnit = defineObject({
  apiName: "ColdChainUnit",
  displayName: "Cold Chain Unit",
  pluralDisplayName: "Cold Chain Units",
  description: "A physical cold-chain storage or transport unit (freezer, cold room, refrigerated truck) monitored for temperature compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    unitId: str(),
    unitType: str(),
    currentTemperatureCelsius: dbl(),
    setpointTemperatureCelsius: dbl(),
    capacityKg: dbl(),
    occupiedKg: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcessingPhaseRecord = defineObject({
  apiName: "ProcessingPhaseRecord",
  displayName: "Processing Phase Record",
  pluralDisplayName: "Processing Phase Records",
  description: "A record of a single processing phase (filleting, freezing, packaging, etc.) executed by robotic systems under governor oversight.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    robotFleetId: str(),
    startedAt: ts(),
    completedAt: ts(),
    throughputUnitsPerHour: dbl(),
    accidentFree: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchContainsQualityTest = defineLink({
  apiName: "batchContainsQualityTest",
  one: {
    object: objIntakeBatch,
    metadata: {
      apiName: "qualityTests",
      displayName: "qualityTests",
      pluralDisplayName: "qualityTests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQualityTestRecord,
    metadata: {
      apiName: "sourceBatch",
      displayName: "sourceBatch",
      pluralDisplayName: "sourceBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBatchYieldsTraceabilityLot = defineLink({
  apiName: "batchYieldsTraceabilityLot",
  one: {
    object: objIntakeBatch,
    metadata: {
      apiName: "traceabilityLots",
      displayName: "traceabilityLots",
      pluralDisplayName: "traceabilityLots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTraceabilityLot,
    metadata: {
      apiName: "sourceBatch",
      displayName: "sourceBatch",
      pluralDisplayName: "sourceBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTraceabilityLotTriggersRecallAssessment = defineLink({
  apiName: "traceabilityLotTriggersRecallAssessment",
  one: {
    object: objTraceabilityLot,
    metadata: {
      apiName: "recallAssessments",
      displayName: "recallAssessments",
      pluralDisplayName: "recallAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRecallAssessment,
    metadata: {
      apiName: "affectedLot",
      displayName: "affectedLot",
      pluralDisplayName: "affectedLot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkColdChainUnitStoresTraceabilityLot = defineLink({
  apiName: "coldChainUnitStoresTraceabilityLot",
  one: {
    object: objColdChainUnit,
    metadata: {
      apiName: "storedLots",
      displayName: "storedLots",
      pluralDisplayName: "storedLots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTraceabilityLot,
    metadata: {
      apiName: "storageUnit",
      displayName: "storageUnit",
      pluralDisplayName: "storageUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcessingPhaseProducesTraceabilityLot = defineLink({
  apiName: "processingPhaseProducesTraceabilityLot",
  one: {
    object: objProcessingPhaseRecord,
    metadata: {
      apiName: "producedLots",
      displayName: "producedLots",
      pluralDisplayName: "producedLots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTraceabilityLot,
    metadata: {
      apiName: "sourcePhase",
      displayName: "sourcePhase",
      pluralDisplayName: "sourcePhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterIntakeBatch = defineCreateObjectAction({
  objectType: objIntakeBatch,
  apiName: "register-intake-batch",
  displayName: "Register Intake Batch",
  description: "Registers a new raw seafood intake batch at dock receipt, capturing species, weight, origin, and cold-chain integrity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchCode: reqStr(),
    species: reqStr(),
    grossWeightKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordQualityTest = defineCreateObjectAction({
  objectType: objQualityTestRecord,
  apiName: "record-quality-test",
  displayName: "Record Quality Test",
  description: "Records a quality or safety test result against a batch, including method, value, and pass/fail determination.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    testType: reqStr(),
    testMethod: reqStr(),
    resultValue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateRecallAssessment = defineCreateObjectAction({
  objectType: objRecallAssessment,
  apiName: "initiate-recall-assessment",
  displayName: "Initiate Recall Assessment",
  description: "Creates a new recall assessment triggered by a quality failure, complaint, or regulatory notice, requiring governor approval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    triggerEvent: reqStr(),
    riskClassification: reqStr(),
    affectedLotCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateColdChainStatus = defineCreateObjectAction({
  objectType: objColdChainUnit,
  apiName: "update-cold-chain-status",
  displayName: "Update Cold Chain Status",
  description: "Updates the current temperature, load, and alarm state of a cold-chain storage or transport unit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    unitId: reqStr(),
    unitType: reqStr(),
    currentTemperatureCelsius: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogProcessingPhase = defineCreateObjectAction({
  objectType: objProcessingPhaseRecord,
  apiName: "log-processing-phase",
  displayName: "Log Processing Phase",
  description: "Logs a completed robotic processing phase including throughput, timing, and accident-free verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    robotFleetId: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
