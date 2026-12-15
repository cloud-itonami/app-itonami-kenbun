import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Finding } from './Finding.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace DedupeRecord {
  export type PropertyKeys =
    | 'candidateFindingId'
    | 'canonicalFindingId'
    | 'checkedAt'
    | 'createdAt'
    | 'dedupeId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isDuplicate'
    | 'similarityScore'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly linkedFindings: Finding.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CandidateFindingId'
     */
    readonly candidateFindingId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalFindingId'
     */
    readonly canonicalFindingId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CheckedAt'
     */
    readonly checkedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DedupeId'
     */
    readonly dedupeId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsDuplicate'
     */
    readonly isDuplicate: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SimilarityScore'
     */
    readonly similarityScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<DedupeRecord, DedupeRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DedupeRecord.Props = keyof DedupeRecord.Props,
  > = $Osdk.Instance<DedupeRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DedupeRecord.Props = keyof DedupeRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DedupeRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DedupeRecord';
  primaryKeyApiName: 'dedupeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DedupeRecord.ObjectSet;
    props: DedupeRecord.Props;
    linksType: DedupeRecord.Links;
    strictProps: DedupeRecord.StrictProps;
    requiredProps: 'dedupeId';
    apiName: 'DedupeRecord';
    description: 'Record tracking whether a finding has been identified as a duplicate of a prior finding.';
    displayName: 'Dedupe Record (重複排除記録)';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      linkedFindings: $ObjectMetadata.Link<Finding, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'dedupeId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CandidateFindingId'
       */
      candidateFindingId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalFindingId'
       */
      canonicalFindingId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CheckedAt'
       */
      checkedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DedupeId'
       */
      dedupeId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsDuplicate'
       */
      isDuplicate: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SimilarityScore'
       */
      similarityScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.DedupeRecord';
    status: 'ACTIVE';
    titleProperty: 'dedupeId';
    type: 'object';
    visibility: undefined;
  };
}

export const DedupeRecord = {
  type: 'object',
  apiName: 'DedupeRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'dedupeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DedupeRecord',
  },
} satisfies DedupeRecord & { internalDoNotUseMetadata: { rid: string } } as DedupeRecord;
