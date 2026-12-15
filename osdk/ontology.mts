import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-tsukuroi under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSocialPost = defineObject({
  apiName: "SocialPost",
  displayName: "Social Post",
  pluralDisplayName: "Social Posts",
  description: "A social post entity governed by the Tsukuroi state machine, tracking lifecycle transitions and content metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contentHash: str(),
    stateMachineState: str(),
    isPublished: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objClosureAttestation = defineObject({
  apiName: "ClosureAttestation",
  displayName: "Closure Attestation",
  pluralDisplayName: "Closure Attestations",
  description: "A formal attestation record confirming that all closure conditions for a given artifact or patch have been satisfied.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    attestationDigest: str(),
    signedBy: str(),
    issuedAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPatchProposal = defineObject({
  apiName: "PatchProposal",
  displayName: "Patch Proposal",
  pluralDisplayName: "Patch Proposals",
  description: "A proposed patch to the repository artifacts, subject to validation and remediation workflows.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    targetFilePath: str(),
    changeSummary: str(),
    proposedAt: ts(),
    riskScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRemediationMandate = defineObject({
  apiName: "RemediationMandate",
  displayName: "Remediation Mandate",
  pluralDisplayName: "Remediation Mandates",
  description: "A governance mandate issued to remediate identified issues in repository artifacts, enforcing corrective action timelines.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    mandateScope: str(),
    deadline: ts(),
    severityLevel: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSilenTsukuroiReview = defineObject({
  apiName: "SilenTsukuroiReview",
  displayName: "Silen Tsukuroi Review",
  pluralDisplayName: "Silen Tsukuroi Reviews",
  description: "A review record within the Silen governance framework, evaluating patches, attestations, and mandates for compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reviewVerdict: str(),
    reviewerDid: str(),
    reviewedAt: ts(),
    complianceScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRepositoryContract = defineObject({
  apiName: "RepositoryContract",
  displayName: "Repository Contract",
  pluralDisplayName: "Repository Contracts",
  description: "A contract definition governing the invariants and obligations of the repository, including dependency and identity constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contractVersion: str(),
    enforcedInvariants: int(),
    lastValidatedAt: ts(),
    isEnforced: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSocialPostHasAttestation = defineLink({
  apiName: "socialPostHasAttestation",
  one: {
    object: objSocialPost,
    metadata: {
      apiName: "attestations",
      displayName: "attestations",
      pluralDisplayName: "attestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClosureAttestation,
    metadata: {
      apiName: "socialPost",
      displayName: "socialPost",
      pluralDisplayName: "socialPost",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPatchProposalTriggersMandate = defineLink({
  apiName: "patchProposalTriggersMandate",
  one: {
    object: objPatchProposal,
    metadata: {
      apiName: "mandates",
      displayName: "mandates",
      pluralDisplayName: "mandates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRemediationMandate,
    metadata: {
      apiName: "patchProposal",
      displayName: "patchProposal",
      pluralDisplayName: "patchProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSilenReviewEvaluatesPatch = defineLink({
  apiName: "silenReviewEvaluatesPatch",
  one: {
    object: objSilenTsukuroiReview,
    metadata: {
      apiName: "evaluatedPatches",
      displayName: "evaluatedPatches",
      pluralDisplayName: "evaluatedPatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPatchProposal,
    metadata: {
      apiName: "silenReview",
      displayName: "silenReview",
      pluralDisplayName: "silenReview",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSilenReviewVerifiesAttestation = defineLink({
  apiName: "silenReviewVerifiesAttestation",
  one: {
    object: objSilenTsukuroiReview,
    metadata: {
      apiName: "verifiedAttestations",
      displayName: "verifiedAttestations",
      pluralDisplayName: "verifiedAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClosureAttestation,
    metadata: {
      apiName: "silenReview",
      displayName: "silenReview",
      pluralDisplayName: "silenReview",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRepositoryContractGovernsPatch = defineLink({
  apiName: "repositoryContractGovernsPatch",
  one: {
    object: objRepositoryContract,
    metadata: {
      apiName: "governedPatches",
      displayName: "governedPatches",
      pluralDisplayName: "governedPatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPatchProposal,
    metadata: {
      apiName: "repositoryContract",
      displayName: "repositoryContract",
      pluralDisplayName: "repositoryContract",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionTransitionSocialPostState = defineCreateObjectAction({
  objectType: objSocialPost,
  apiName: "transition-social-post-state",
  displayName: "Transition Social Post State",
  description: "Advance or revert the state machine state of a social post, enforcing valid transition rules defined in the state machine.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contentHash: reqStr(),
    stateMachineState: reqStr(),
    isPublished: reqBool(),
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
  description: "Issue a new closure attestation for a social post or patch, computing the attestation digest and recording the signing authority.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    attestationDigest: reqStr(),
    signedBy: reqStr(),
    issuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitPatchProposal = defineCreateObjectAction({
  objectType: objPatchProposal,
  apiName: "submit-patch-proposal",
  displayName: "Submit Patch Proposal",
  description: "Submit a new patch proposal targeting a repository file, computing the initial risk score and routing to validation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    targetFilePath: reqStr(),
    changeSummary: reqStr(),
    proposedAt: reqTs(),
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
  description: "Activate a remediation mandate in response to a failed validation or review, setting the deadline and severity level.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    mandateScope: reqStr(),
    deadline: reqTs(),
    severityLevel: reqInt(),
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
  description: "Finalize a Silen review by recording the verdict, compliance score, and reviewer identity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reviewVerdict: reqStr(),
    reviewerDid: reqStr(),
    reviewedAt: reqTs(),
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
  description: "Run contract validation against the current repository state, updating the lastValidatedAt timestamp and enforcement flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contractVersion: reqStr(),
    enforcedInvariants: reqInt(),
    lastValidatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
