import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace captureEvidence {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capturedAt: {
      displayName: 'CapturedAt';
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
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    evidenceId: {
      displayName: 'EvidenceId';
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
    expectedBehavior: {
      displayName: 'ExpectedBehavior';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    findingId: {
      displayName: 'FindingId';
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
    isReproducible: {
      displayName: 'IsReproducible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    observedBehavior: {
      displayName: 'ObservedBehavior';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reproductionSteps: {
      displayName: 'ReproductionSteps';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceFindingId: {
      displayName: 'SourceFindingId';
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
   * Attach a new evidence record to a finding with reproduction details.
   */
  export interface Params {
    readonly capturedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly evidenceId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expectedBehavior?: ActionParam.PrimitiveType<'string'> | null;

    readonly findingId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReproducible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly observedBehavior: ActionParam.PrimitiveType<'string'>;

    readonly reproductionSteps: ActionParam.PrimitiveType<'string'>;

    readonly sourceFindingId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Attach a new evidence record to a finding with reproduction details.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: captureEvidence.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<captureEvidence.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Attach a new evidence record to a finding with reproduction details.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [capturedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} evidenceId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [expectedBehavior]
 * @param {ActionParam.PrimitiveType<"string">} [findingId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isReproducible]
 * @param {ActionParam.PrimitiveType<"string">} observedBehavior
 * @param {ActionParam.PrimitiveType<"string">} reproductionSteps
 * @param {ActionParam.PrimitiveType<"string">} sourceFindingId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface captureEvidence extends ActionDefinition<captureEvidence.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'captureEvidence';
    description: 'Attach a new evidence record to a finding with reproduction details.';
    displayName: 'Capture Evidence';
    modifiedEntities: {
      Evidence: {
        created: true;
        modified: false;
      };
    };
    parameters: captureEvidence.ParamsDefinition;
    rid: 'ri.action.capture-evidence';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'capture-evidence';

    signatures: captureEvidence.Signatures;
  };
  apiName: 'captureEvidence';
  type: 'action';
  unsanitizedApiName: 'capture-evidence';
  osdkMetadata: typeof $osdkMetadata;
}

export const captureEvidence: captureEvidence = {
  apiName: 'captureEvidence',
  type: 'action',
  unsanitizedApiName: 'capture-evidence',
  osdkMetadata: $osdkMetadata,
};
