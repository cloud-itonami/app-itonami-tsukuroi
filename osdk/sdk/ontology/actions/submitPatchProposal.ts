import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitPatchProposal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    changeSummary: {
      displayName: 'ChangeSummary';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposedAt: {
      displayName: 'ProposedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    riskScore: {
      displayName: 'RiskScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    targetFilePath: {
      displayName: 'TargetFilePath';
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
   * Submit a new patch proposal targeting a repository file, computing the initial risk score and routing to validation.
   */
  export interface Params {
    readonly changeSummary: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly proposedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly riskScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly targetFilePath: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submit a new patch proposal targeting a repository file, computing the initial risk score and routing to validation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitPatchProposal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitPatchProposal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submit a new patch proposal targeting a repository file, computing the initial risk score and routing to validation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} changeSummary
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} proposedAt
 * @param {ActionParam.PrimitiveType<"double">} [riskScore]
 * @param {ActionParam.PrimitiveType<"string">} targetFilePath
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitPatchProposal extends ActionDefinition<submitPatchProposal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitPatchProposal';
    description: 'Submit a new patch proposal targeting a repository file, computing the initial risk score and routing to validation.';
    displayName: 'Submit Patch Proposal';
    modifiedEntities: {
      PatchProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: submitPatchProposal.ParamsDefinition;
    rid: 'ri.action.submit-patch-proposal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-patch-proposal';

    signatures: submitPatchProposal.Signatures;
  };
  apiName: 'submitPatchProposal';
  type: 'action';
  unsanitizedApiName: 'submit-patch-proposal';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitPatchProposal: submitPatchProposal = {
  apiName: 'submitPatchProposal',
  type: 'action',
  unsanitizedApiName: 'submit-patch-proposal',
  osdkMetadata: $osdkMetadata,
};
