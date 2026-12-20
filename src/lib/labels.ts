import type { EligibilityTag, ProgramStatus, ProgramType, ValueTier } from "./types";

export const TYPE_LABELS: Record<ProgramType, string> = {
  grant: "Non-dilutive grant",
  pitch: "Pitch competition",
  credits: "Startup credits",
  accelerator: "Bootstrapped-friendly accelerator",
};

export const TYPE_SLUGS: Record<string, ProgramType> = {
  "non-dilutive-grant": "grant",
  "pitch-competition": "pitch",
  "startup-credits": "credits",
  "bootstrapped-accelerator": "accelerator",
};

export const TYPE_PATHS: Record<ProgramType, string> = {
  grant: "non-dilutive-grant",
  pitch: "pitch-competition",
  credits: "startup-credits",
  accelerator: "bootstrapped-accelerator",
};

export const ELIGIBILITY_LABELS: Record<EligibilityTag, string> = {
  "us-small-business": "US small business",
  bootstrapped: "Bootstrapped / no VC required",
  "women-minority-veteran": "Women, minority, or veteran-owned",
  "state-local": "State or local",
  global: "Global",
};

export const ELIGIBILITY_SLUGS: Record<string, EligibilityTag> = {
  "us-small-business": "us-small-business",
  bootstrapped: "bootstrapped",
  "women-minority-veteran": "women-minority-veteran",
  "state-local": "state-local",
  global: "global",
};

export const VALUE_LABELS: Record<ValueTier, string> = {
  "under-5k": "Under $5,000",
  "5k-25k": "$5,000 to $25,000",
  "25k-100k": "$25,000 to $100,000",
  "100k-plus": "$100,000 and up",
  varies: "Amount varies",
};

export const STATUS_LABELS: Record<ProgramStatus, string> = {
  open: "Open",
  rolling: "Rolling",
  upcoming: "Upcoming",
  paused: "Paused",
  closed: "Closed",
  retired: "Retired",
  confirm: "Confirm deadline",
};

export const DEADLINE_VIEWS = {
  "closing-this-week": {
    title: "Closing this week",
    description: "Programs with a verified deadline in the next seven days.",
  },
  "closing-this-month": {
    title: "Closing this month",
    description: "Programs with a verified deadline before the end of this month.",
  },
  rolling: {
    title: "Rolling programs",
    description: "Grants, credits, and platforms that accept applications without a single published close date.",
  },
} as const;
