import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeSilenReview {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    complianceScore: {
      displayName: 'ComplianceScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    reviewedAt: {
      displayName: 'ReviewedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    reviewerDid: {
      displayName: 'ReviewerDid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewVerdict: {
      displayName: 'ReviewVerdict';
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
   * Finalize a Silen review by recording the verdict, compliance score, and reviewer identity.
   */
  export interface Params {
    readonly complianceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly reviewedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly reviewerDid: ActionParam.PrimitiveType<'string'>;

    readonly reviewVerdict: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalize a Silen review by recording the verdict, compliance score, and reviewer identity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeSilenReview.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeSilenReview.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalize a Silen review by recording the verdict, compliance score, and reviewer identity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [complianceScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} reviewedAt
 * @param {ActionParam.PrimitiveType<"string">} reviewerDid
 * @param {ActionParam.PrimitiveType<"string">} reviewVerdict
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completeSilenReview extends ActionDefinition<completeSilenReview.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeSilenReview';
    description: 'Finalize a Silen review by recording the verdict, compliance score, and reviewer identity.';
    displayName: 'Complete Silen Review';
    modifiedEntities: {
      SilenTsukuroiReview: {
        created: true;
        modified: false;
      };
    };
    parameters: completeSilenReview.ParamsDefinition;
    rid: 'ri.action.complete-silen-review';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-silen-review';

    signatures: completeSilenReview.Signatures;
  };
  apiName: 'completeSilenReview';
  type: 'action';
  unsanitizedApiName: 'complete-silen-review';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeSilenReview: completeSilenReview = {
  apiName: 'completeSilenReview',
  type: 'action',
  unsanitizedApiName: 'complete-silen-review',
  osdkMetadata: $osdkMetadata,
};
