import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPatchProposal = defineObject({
  apiName: "PatchProposal",
  displayName: "Patch Proposal",
  pluralDisplayName: "Patch Proposals",
  description: "A proposed code patch submitted for validation against repository contracts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposalTitle: str(),
    submittedAt: ts(),
    isApproved: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRemediationMandate = defineObject({
  apiName: "RemediationMandate",
  displayName: "Remediation Mandate",
  pluralDisplayName: "Remediation Mandates",
  description: "A formal mandate issued to remediate identified issues in the repository.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    mandateScope: str(),
    severityLevel: int(),
    issuedAt: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objClosureAttestation = defineObject({
  apiName: "ClosureAttestation",
  displayName: "Closure Attestation",
  pluralDisplayName: "Closure Attestations",
  description: "An attestation confirming that a remediation or patch has been fully closed.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    attestationDigest: str(),
    signedAt: ts(),
    isVerified: bool(),
    coverageRatio: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSilenTsukuroiReview = defineObject({
  apiName: "SilenTsukuroiReview",
  displayName: "Silen Tsukuroi Review",
  pluralDisplayName: "Silen Tsukuroi Reviews",
  description: "A review record for the silen (silent) review process in the Tsukuroi repository.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reviewerId: str(),
    reviewStatus: str(),
    startedAt: ts(),
    completedAt: ts(),
    isBlocking: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRepositoryContract = defineObject({
  apiName: "RepositoryContract",
  displayName: "Repository Contract",
  pluralDisplayName: "Repository Contracts",
  description: "A contract defining the invariants and rules governing the repository structure and behavior.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contractVersion: str(),
    charterGateCount: int(),
    manifestInvariants: str(),
    lastValidatedAt: ts(),
    isValid: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPost = defineObject({
  apiName: "SocialPost",
  displayName: "Social Post",
  pluralDisplayName: "Social Posts",
  description: "A social post entity managed through the Tsukuroi state machine for lifecycle transitions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    postContent: str(),
    currentState: str(),
    transitionCount: int(),
    isPublished: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMandateCoversPatch = defineLink({
  apiName: "mandateCoversPatch",
  one: {
    object: objRemediationMandate,
    metadata: {
      apiName: "coveredPatches",
      displayName: "coveredPatches",
      pluralDisplayName: "coveredPatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPatchProposal,
    metadata: {
      apiName: "governingMandate",
      displayName: "governingMandate",
      pluralDisplayName: "governingMandate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPatchClosedByAttestation = defineLink({
  apiName: "patchClosedByAttestation",
  one: {
    object: objPatchProposal,
    metadata: {
      apiName: "closingAttestations",
      displayName: "closingAttestations",
      pluralDisplayName: "closingAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClosureAttestation,
    metadata: {
      apiName: "attestedPatch",
      displayName: "attestedPatch",
      pluralDisplayName: "attestedPatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReviewValidatesContract = defineLink({
  apiName: "reviewValidatesContract",
  one: {
    object: objSilenTsukuroiReview,
    metadata: {
      apiName: "validatedContracts",
      displayName: "validatedContracts",
      pluralDisplayName: "validatedContracts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRepositoryContract,
    metadata: {
      apiName: "reviewingRecord",
      displayName: "reviewingRecord",
      pluralDisplayName: "reviewingRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkContractGovernsMandate = defineLink({
  apiName: "contractGovernsMandate",
  one: {
    object: objRepositoryContract,
    metadata: {
      apiName: "governedMandates",
      displayName: "governedMandates",
      pluralDisplayName: "governedMandates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRemediationMandate,
    metadata: {
      apiName: "governingContract",
      displayName: "governingContract",
      pluralDisplayName: "governingContract",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPostReferencesAttestation = defineLink({
  apiName: "postReferencesAttestation",
  one: {
    object: objSocialPost,
    metadata: {
      apiName: "referencedAttestations",
      displayName: "referencedAttestations",
      pluralDisplayName: "referencedAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClosureAttestation,
    metadata: {
      apiName: "referencingPost",
      displayName: "referencingPost",
      pluralDisplayName: "referencingPost",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "tsukuroiGovernanceToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "tsukuroiGovernanceGovernedRecords",
      displayName: "tsukuroiGovernanceGovernedRecords",
      pluralDisplayName: "tsukuroiGovernanceGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPatchProposal,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "tsukuroiGovernanceToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "tsukuroiGovernanceDomainItems",
      displayName: "tsukuroiGovernanceDomainItems",
      pluralDisplayName: "tsukuroiGovernanceDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPatchProposal,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionSubmitPatchProposal = defineCreateObjectAction({
  objectType: objPatchProposal,
  apiName: "submit-patch-proposal",
  displayName: "Submit Patch Proposal",
  description: "Creates a new patch proposal record and initiates validation against the repository contract.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposalTitle: reqStr(),
    submittedAt: reqTs(),
    isApproved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateRemediationMandate = defineCreateObjectAction({
  objectType: objRemediationMandate,
  apiName: "activate-remediation-mandate",
  displayName: "Activate Remediation Mandate",
  description: "Transitions a remediation mandate from draft to active state, enabling enforcement of required changes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    mandateScope: reqStr(),
    severityLevel: reqInt(),
    issuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueClosureAttestation = defineCreateObjectAction({
  objectType: objClosureAttestation,
  apiName: "issue-closure-attestation",
  displayName: "Issue Closure Attestation",
  description: "Issues a signed closure attestation confirming that all remediation requirements have been satisfied.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    attestationDigest: reqStr(),
    signedAt: reqTs(),
    isVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteSilenReview = defineCreateObjectAction({
  objectType: objSilenTsukuroiReview,
  apiName: "complete-silen-review",
  displayName: "Complete Silen Review",
  description: "Marks a silen review as completed and records the final review outcome.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reviewerId: reqStr(),
    reviewStatus: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateRepositoryContract = defineCreateObjectAction({
  objectType: objRepositoryContract,
  apiName: "validate-repository-contract",
  displayName: "Validate Repository Contract",
  description: "Runs charter gate and manifest invariant checks against the repository contract.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contractVersion: reqStr(),
    charterGateCount: reqInt(),
    manifestInvariants: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTransitionSocialPostState = defineCreateObjectAction({
  objectType: objSocialPost,
  apiName: "transition-social-post-state",
  displayName: "Transition Social Post State",
  description: "Advances a social post to the next state in the Tsukuroi state machine.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    postContent: reqStr(),
    currentState: reqStr(),
    transitionCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
