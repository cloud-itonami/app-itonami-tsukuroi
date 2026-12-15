export const REPO_FULL_NAME = "cloud-itonami/app-itonami-tsukuroi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-tsukuroi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.tsukuroisilengovernance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiTsukuroi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Tsukuroi Silen Governance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Tsukuroi social-post state machine, closure attestation pipeline, and remediation governance artifacts within the app-itonami product wave." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/tsukuroi-silen-governance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SocialPost": "entityId",
  "ClosureAttestation": "entityId",
  "PatchProposal": "entityId",
  "RemediationMandate": "entityId",
  "SilenTsukuroiReview": "entityId",
  "RepositoryContract": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "transition-social-post-state": {
    "objectType": "SocialPost",
    "primaryKey": "entityId"
  },
  "issue-closure-attestation": {
    "objectType": "ClosureAttestation",
    "primaryKey": "entityId"
  },
  "submit-patch-proposal": {
    "objectType": "PatchProposal",
    "primaryKey": "entityId"
  },
  "activate-remediation-mandate": {
    "objectType": "RemediationMandate",
    "primaryKey": "entityId"
  },
  "complete-silen-review": {
    "objectType": "SilenTsukuroiReview",
    "primaryKey": "entityId"
  },
  "validate-repository-contract": {
    "objectType": "RepositoryContract",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
