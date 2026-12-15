export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-1020" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-102-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.seafoodprocessingoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic1020" as const;
export const ONTOLOGY_DISPLAY_NAME = "Seafood Processing Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC 1020 seafood processing operations covering intake, quality testing, traceability, recall assessment, and robotic cold-chain execution under an independent governor." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/seafood-processing-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IntakeBatch": "entityId",
  "QualityTestRecord": "entityId",
  "TraceabilityLot": "entityId",
  "RecallAssessment": "entityId",
  "ColdChainUnit": "entityId",
  "ProcessingPhaseRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-intake-batch": {
    "objectType": "IntakeBatch",
    "primaryKey": "entityId"
  },
  "record-quality-test": {
    "objectType": "QualityTestRecord",
    "primaryKey": "entityId"
  },
  "initiate-recall-assessment": {
    "objectType": "RecallAssessment",
    "primaryKey": "entityId"
  },
  "update-cold-chain-status": {
    "objectType": "ColdChainUnit",
    "primaryKey": "entityId"
  },
  "log-processing-phase": {
    "objectType": "ProcessingPhaseRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
