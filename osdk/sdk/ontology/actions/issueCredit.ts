import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueCredit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    creditAmount: {
      displayName: 'CreditAmount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    creditId: {
      displayName: 'CreditId';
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
    findingId: {
      displayName: 'FindingId';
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
    issuedAt: {
      displayName: 'IssuedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    reporterType: {
      displayName: 'ReporterType';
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
   * Issue credit to a reporter whose finding was admitted during triage.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly creditAmount: ActionParam.PrimitiveType<'integer'>;

    readonly creditId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly findingId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly reporterType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issue credit to a reporter whose finding was admitted during triage.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueCredit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueCredit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Issue credit to a reporter whose finding was admitted during triage.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} creditAmount
 * @param {ActionParam.PrimitiveType<"string">} creditId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} findingId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [issuedAt]
 * @param {ActionParam.PrimitiveType<"string">} reporterType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueCredit extends ActionDefinition<issueCredit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueCredit';
    description: 'Issue credit to a reporter whose finding was admitted during triage.';
    displayName: 'Issue Credit';
    modifiedEntities: {
      CreditRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: issueCredit.ParamsDefinition;
    rid: 'ri.action.issue-credit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-credit';

    signatures: issueCredit.Signatures;
  };
  apiName: 'issueCredit';
  type: 'action';
  unsanitizedApiName: 'issue-credit';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueCredit: issueCredit = {
  apiName: 'issueCredit',
  type: 'action',
  unsanitizedApiName: 'issue-credit',
  osdkMetadata: $osdkMetadata,
};
