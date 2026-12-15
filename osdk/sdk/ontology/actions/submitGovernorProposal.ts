import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitGovernorProposal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditLedgerEntryId: {
      displayName: 'AuditLedgerEntryId';
      multiplicity: false;
      nullable: true;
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
    governorApproved: {
      displayName: 'GovernorApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    operationType: {
      displayName: 'OperationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposalCode: {
      displayName: 'ProposalCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposedEffect: {
      displayName: 'ProposedEffect';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Submit a propose-only operational proposal from the ApparelAdvisor for Governor review.
   */
  export interface Params {
    readonly auditLedgerEntryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly operationType: ActionParam.PrimitiveType<'string'>;

    readonly proposalCode: ActionParam.PrimitiveType<'string'>;

    readonly proposedEffect: ActionParam.PrimitiveType<'string'>;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submit a propose-only operational proposal from the ApparelAdvisor for Governor review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitGovernorProposal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitGovernorProposal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submit a propose-only operational proposal from the ApparelAdvisor for Governor review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [auditLedgerEntryId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [governorApproved]
 * @param {ActionParam.PrimitiveType<"string">} operationType
 * @param {ActionParam.PrimitiveType<"string">} proposalCode
 * @param {ActionParam.PrimitiveType<"string">} proposedEffect
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitGovernorProposal extends ActionDefinition<submitGovernorProposal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitGovernorProposal';
    description: 'Submit a propose-only operational proposal from the ApparelAdvisor for Governor review.';
    displayName: 'Submit Governor Proposal';
    modifiedEntities: {
      GovernorProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: submitGovernorProposal.ParamsDefinition;
    rid: 'ri.action.submit-governor-proposal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-governor-proposal';

    signatures: submitGovernorProposal.Signatures;
  };
  apiName: 'submitGovernorProposal';
  type: 'action';
  unsanitizedApiName: 'submit-governor-proposal';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitGovernorProposal: submitGovernorProposal = {
  apiName: 'submitGovernorProposal',
  type: 'action',
  unsanitizedApiName: 'submit-governor-proposal',
  osdkMetadata: $osdkMetadata,
};
