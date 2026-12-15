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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-1410 under ADR-2608130100 and ADR-0093.",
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

export const objProductionOrder = defineObject({
  apiName: "ProductionOrder",
  displayName: "Production Order",
  pluralDisplayName: "Production Orders",
  description: "Administrative record of a garment production order received by the apparel plant.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderCode: str(),
    garmentType: str(),
    quantity: int(),
    targetCompletionDate: ts(),
    status: str(),
    fairLaborVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPatternSizeSpec = defineObject({
  apiName: "PatternSizeSpec",
  displayName: "Pattern & Size Specification",
  pluralDisplayName: "Pattern & Size Specifications",
  description: "Metadata record describing pattern and size specifications for a garment style.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    specCode: str(),
    styleName: str(),
    sizeRange: str(),
    fabricComposition: str(),
    revisionCount: int(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualityFlag = defineObject({
  apiName: "QualityFlag",
  displayName: "Quality & Labeling Concern",
  pluralDisplayName: "Quality & Labeling Concerns",
  description: "Record of a quality or labeling concern raised during production, always escalated for review.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    flagCode: str(),
    severity: str(),
    concernCategory: str(),
    raisedAt: ts(),
    resolved: bool(),
    affectedQuantity: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShipmentCoordination = defineObject({
  apiName: "ShipmentCoordination",
  displayName: "Shipment Coordination",
  pluralDisplayName: "Shipment Coordinations",
  description: "Record coordinating outbound shipment logistics for completed apparel orders.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shipmentCode: str(),
    carrier: str(),
    destinationRegion: str(),
    dispatchDate: ts(),
    totalWeightKg: dbl(),
    dispatched: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorProposal = defineObject({
  apiName: "GovernorProposal",
  displayName: "Governor Proposal",
  pluralDisplayName: "Governor Proposals",
  description: "A propose-only operational proposal generated by the ApparelAdvisor actor and reviewed by the independent Governor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposalCode: str(),
    operationType: str(),
    proposedEffect: str(),
    submittedAt: ts(),
    governorApproved: bool(),
    auditLedgerEntryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "Immutable append-only record in the audit ledger capturing governance decisions and operational events.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entrySequence: int(),
    eventTimestamp: ts(),
    eventType: str(),
    actorIdentity: str(),
    immutable: bool(),
    checksum: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOrderHasSpec = defineLink({
  apiName: "orderHasSpec",
  one: {
    object: objProductionOrder,
    metadata: {
      apiName: "specifications",
      displayName: "specifications",
      pluralDisplayName: "specifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPatternSizeSpec,
    metadata: {
      apiName: "orders",
      displayName: "orders",
      pluralDisplayName: "orders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrderHasQualityFlag = defineLink({
  apiName: "orderHasQualityFlag",
  one: {
    object: objProductionOrder,
    metadata: {
      apiName: "qualityFlags",
      displayName: "qualityFlags",
      pluralDisplayName: "qualityFlags",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQualityFlag,
    metadata: {
      apiName: "orders",
      displayName: "orders",
      pluralDisplayName: "orders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrderHasShipment = defineLink({
  apiName: "orderHasShipment",
  one: {
    object: objProductionOrder,
    metadata: {
      apiName: "shipments",
      displayName: "shipments",
      pluralDisplayName: "shipments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShipmentCoordination,
    metadata: {
      apiName: "orders",
      displayName: "orders",
      pluralDisplayName: "orders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProposalTargetsOrder = defineLink({
  apiName: "proposalTargetsOrder",
  one: {
    object: objGovernorProposal,
    metadata: {
      apiName: "targetOrders",
      displayName: "targetOrders",
      pluralDisplayName: "targetOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionOrder,
    metadata: {
      apiName: "proposals",
      displayName: "proposals",
      pluralDisplayName: "proposals",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProposalRecordedInLedger = defineLink({
  apiName: "proposalRecordedInLedger",
  one: {
    object: objGovernorProposal,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "proposals",
      displayName: "proposals",
      pluralDisplayName: "proposals",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterProductionOrder = defineCreateObjectAction({
  objectType: objProductionOrder,
  apiName: "register-production-order",
  displayName: "Register Production Order",
  description: "Create a new production order record during the order-intake operation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderCode: reqStr(),
    garmentType: reqStr(),
    quantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdatePatternSizeSpec = defineCreateObjectAction({
  objectType: objPatternSizeSpec,
  apiName: "update-pattern-size-spec",
  displayName: "Update Pattern & Size Spec",
  description: "Revise pattern or size-spec metadata for an existing garment style specification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    specCode: reqStr(),
    styleName: reqStr(),
    sizeRange: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRaiseQualityFlag = defineCreateObjectAction({
  objectType: objQualityFlag,
  apiName: "raise-quality-flag",
  displayName: "Raise Quality Flag",
  description: "Surface a quality or labeling concern that always escalates for operator review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flagCode: reqStr(),
    severity: reqStr(),
    concernCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCoordinateShipment = defineCreateObjectAction({
  objectType: objShipmentCoordination,
  apiName: "coordinate-shipment",
  displayName: "Coordinate Shipment",
  description: "Create or update an outbound shipment coordination record for a completed order.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shipmentCode: reqStr(),
    carrier: reqStr(),
    destinationRegion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitGovernorProposal = defineCreateObjectAction({
  objectType: objGovernorProposal,
  apiName: "submit-governor-proposal",
  displayName: "Submit Governor Proposal",
  description: "Submit a propose-only operational proposal from the ApparelAdvisor for Governor review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposalCode: reqStr(),
    operationType: reqStr(),
    proposedEffect: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Append an immutable entry to the append-only audit ledger recording a governance event.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entrySequence: reqInt(),
    eventTimestamp: reqTs(),
    eventType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
