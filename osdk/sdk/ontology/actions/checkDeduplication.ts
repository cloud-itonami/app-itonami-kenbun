import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace checkDeduplication {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    candidateFindingId: {
      displayName: 'CandidateFindingId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalFindingId: {
      displayName: 'CanonicalFindingId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    checkedAt: {
      displayName: 'CheckedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dedupeId: {
      displayName: 'DedupeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    isDuplicate: {
      displayName: 'IsDuplicate';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    similarityScore: {
      displayName: 'SimilarityScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Compare a finding against existing findings and record whether it is a duplicate.
   */
  export interface Params {
    readonly candidateFindingId: ActionParam.PrimitiveType<'string'>;

    readonly canonicalFindingId: ActionParam.PrimitiveType<'string'>;

    readonly checkedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dedupeId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDuplicate?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly similarityScore: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Compare a finding against existing findings and record whether it is a duplicate.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: checkDeduplication.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<checkDeduplication.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Compare a finding against existing findings and record whether it is a duplicate.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} candidateFindingId
 * @param {ActionParam.PrimitiveType<"string">} canonicalFindingId
 * @param {ActionParam.PrimitiveType<"timestamp">} [checkedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} dedupeId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDuplicate]
 * @param {ActionParam.PrimitiveType<"double">} similarityScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface checkDeduplication extends ActionDefinition<checkDeduplication.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'checkDeduplication';
    description: 'Compare a finding against existing findings and record whether it is a duplicate.';
    displayName: 'Check Deduplication';
    modifiedEntities: {
      DedupeRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: checkDeduplication.ParamsDefinition;
    rid: 'ri.action.check-deduplication';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'check-deduplication';

    signatures: checkDeduplication.Signatures;
  };
  apiName: 'checkDeduplication';
  type: 'action';
  unsanitizedApiName: 'check-deduplication';
  osdkMetadata: typeof $osdkMetadata;
}

export const checkDeduplication: checkDeduplication = {
  apiName: 'checkDeduplication',
  type: 'action',
  unsanitizedApiName: 'check-deduplication',
  osdkMetadata: $osdkMetadata,
};
