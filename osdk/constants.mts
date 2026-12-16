export const REPO_FULL_NAME = "cloud-itonami/app-itonami-tsukuroi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-tsukuroi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.tsukuroigovernance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiTsukuroi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Tsukuroi Repository Governance" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the Tsukuroi C++ repository lifecycle, covering patch proposals, remediation mandates, closure attestations, silen reviews, repository contracts, and social post state machines." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "tsukuroiGovernanceToRepositoryAnchor",
    "fromObject": "PatchProposal",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "tsukuroiGovernanceToCanonicalParent",
    "fromObject": "PatchProposal",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/tsukuroi-governance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PatchProposal": "entityId",
  "RemediationMandate": "entityId",
  "ClosureAttestation": "entityId",
  "SilenTsukuroiReview": "entityId",
  "RepositoryContract": "entityId",
  "SocialPost": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-patch-proposal": {
    "objectType": "PatchProposal",
    "primaryKey": "entityId"
  },
  "activate-remediation-mandate": {
    "objectType": "RemediationMandate",
    "primaryKey": "entityId"
  },
  "issue-closure-attestation": {
    "objectType": "ClosureAttestation",
    "primaryKey": "entityId"
  },
  "complete-silen-review": {
    "objectType": "SilenTsukuroiReview",
    "primaryKey": "entityId"
  },
  "validate-repository-contract": {
    "objectType": "RepositoryContract",
    "primaryKey": "entityId"
  },
  "transition-social-post-state": {
    "objectType": "SocialPost",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
