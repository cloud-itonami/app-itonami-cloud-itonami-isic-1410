export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-1410" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-141-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.apparelmanufacturing1410" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic1410" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Apparel Manufacturing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 1410 apparel-plant operations coordination covering order intake, pattern/size-spec metadata, quality flagging, and shipment coordination under a propose-only governance model." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/apparel-manufacturing-1410-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionOrder": "entityId",
  "PatternSizeSpec": "entityId",
  "QualityFlag": "entityId",
  "ShipmentCoordination": "entityId",
  "GovernorProposal": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-production-order": {
    "objectType": "ProductionOrder",
    "primaryKey": "entityId"
  },
  "update-pattern-size-spec": {
    "objectType": "PatternSizeSpec",
    "primaryKey": "entityId"
  },
  "raise-quality-flag": {
    "objectType": "QualityFlag",
    "primaryKey": "entityId"
  },
  "coordinate-shipment": {
    "objectType": "ShipmentCoordination",
    "primaryKey": "entityId"
  },
  "submit-governor-proposal": {
    "objectType": "GovernorProposal",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
