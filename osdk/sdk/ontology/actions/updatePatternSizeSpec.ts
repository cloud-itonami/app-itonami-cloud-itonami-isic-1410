import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updatePatternSizeSpec {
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
    fabricComposition: {
      displayName: 'FabricComposition';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    revisionCount: {
      displayName: 'RevisionCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    sizeRange: {
      displayName: 'SizeRange';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    specCode: {
      displayName: 'SpecCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    styleName: {
      displayName: 'StyleName';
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
   * Revise pattern or size-spec metadata for an existing garment style specification.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fabricComposition?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly revisionCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly sizeRange: ActionParam.PrimitiveType<'string'>;

    readonly specCode: ActionParam.PrimitiveType<'string'>;

    readonly styleName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Revise pattern or size-spec metadata for an existing garment style specification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updatePatternSizeSpec.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updatePatternSizeSpec.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Revise pattern or size-spec metadata for an existing garment style specification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [fabricComposition]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"integer">} [revisionCount]
 * @param {ActionParam.PrimitiveType<"string">} sizeRange
 * @param {ActionParam.PrimitiveType<"string">} specCode
 * @param {ActionParam.PrimitiveType<"string">} styleName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updatePatternSizeSpec extends ActionDefinition<updatePatternSizeSpec.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updatePatternSizeSpec';
    description: 'Revise pattern or size-spec metadata for an existing garment style specification.';
    displayName: 'Update Pattern & Size Spec';
    modifiedEntities: {
      PatternSizeSpec: {
        created: true;
        modified: false;
      };
    };
    parameters: updatePatternSizeSpec.ParamsDefinition;
    rid: 'ri.action.update-pattern-size-spec';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-pattern-size-spec';

    signatures: updatePatternSizeSpec.Signatures;
  };
  apiName: 'updatePatternSizeSpec';
  type: 'action';
  unsanitizedApiName: 'update-pattern-size-spec';
  osdkMetadata: typeof $osdkMetadata;
}

export const updatePatternSizeSpec: updatePatternSizeSpec = {
  apiName: 'updatePatternSizeSpec',
  type: 'action',
  unsanitizedApiName: 'update-pattern-size-spec',
  osdkMetadata: $osdkMetadata,
};
