import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace raiseQualityFlag {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    affectedQuantity: {
      displayName: 'AffectedQuantity';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    concernCategory: {
      displayName: 'ConcernCategory';
      multiplicity: false;
      nullable: false;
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
    flagCode: {
      displayName: 'FlagCode';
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
    raisedAt: {
      displayName: 'RaisedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    resolved: {
      displayName: 'Resolved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    severity: {
      displayName: 'Severity';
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
   * Surface a quality or labeling concern that always escalates for operator review.
   */
  export interface Params {
    readonly affectedQuantity?: ActionParam.PrimitiveType<'integer'> | null;

    readonly concernCategory: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flagCode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly raisedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly resolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly severity: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Surface a quality or labeling concern that always escalates for operator review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: raiseQualityFlag.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<raiseQualityFlag.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Surface a quality or labeling concern that always escalates for operator review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [affectedQuantity]
 * @param {ActionParam.PrimitiveType<"string">} concernCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} flagCode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [raisedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} [resolved]
 * @param {ActionParam.PrimitiveType<"string">} severity
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface raiseQualityFlag extends ActionDefinition<raiseQualityFlag.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'raiseQualityFlag';
    description: 'Surface a quality or labeling concern that always escalates for operator review.';
    displayName: 'Raise Quality Flag';
    modifiedEntities: {
      QualityFlag: {
        created: true;
        modified: false;
      };
    };
    parameters: raiseQualityFlag.ParamsDefinition;
    rid: 'ri.action.raise-quality-flag';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'raise-quality-flag';

    signatures: raiseQualityFlag.Signatures;
  };
  apiName: 'raiseQualityFlag';
  type: 'action';
  unsanitizedApiName: 'raise-quality-flag';
  osdkMetadata: typeof $osdkMetadata;
}

export const raiseQualityFlag: raiseQualityFlag = {
  apiName: 'raiseQualityFlag',
  type: 'action',
  unsanitizedApiName: 'raise-quality-flag',
  osdkMetadata: $osdkMetadata,
};
