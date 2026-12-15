import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace admitBatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    admittedCount: {
      displayName: 'AdmittedCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    batchId: {
      displayName: 'BatchId';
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
    isComplete: {
      displayName: 'IsComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    processedAt: {
      displayName: 'ProcessedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    rejectedCount: {
      displayName: 'RejectedCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    undecidableCount: {
      displayName: 'UndecidableCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Process an intake batch and return separate counts for admitted, rejected, and undecidable verdicts. Never returns a single boolean.
   */
  export interface Params {
    readonly admittedCount: ActionParam.PrimitiveType<'integer'>;

    readonly batchId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly processedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly rejectedCount: ActionParam.PrimitiveType<'integer'>;

    readonly undecidableCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Process an intake batch and return separate counts for admitted, rejected, and undecidable verdicts. Never returns a single boolean.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: admitBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<admitBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Process an intake batch and return separate counts for admitted, rejected, and undecidable verdicts. Never returns a single boolean.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} admittedCount
 * @param {ActionParam.PrimitiveType<"string">} batchId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isComplete]
 * @param {ActionParam.PrimitiveType<"timestamp">} [processedAt]
 * @param {ActionParam.PrimitiveType<"integer">} rejectedCount
 * @param {ActionParam.PrimitiveType<"integer">} undecidableCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface admitBatch extends ActionDefinition<admitBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'admitBatch';
    description: 'Process an intake batch and return separate counts for admitted, rejected, and undecidable verdicts. Never returns a single boolean.';
    displayName: 'Admit Batch';
    modifiedEntities: {
      IntakeBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: admitBatch.ParamsDefinition;
    rid: 'ri.action.admit-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'admit-batch';

    signatures: admitBatch.Signatures;
  };
  apiName: 'admitBatch';
  type: 'action';
  unsanitizedApiName: 'admit-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const admitBatch: admitBatch = {
  apiName: 'admitBatch',
  type: 'action',
  unsanitizedApiName: 'admit-batch',
  osdkMetadata: $osdkMetadata,
};
