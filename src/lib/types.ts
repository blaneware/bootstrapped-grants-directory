export type ProgramType = "grant" | "pitch" | "credits" | "accelerator";

export type ProgramStatus =
  | "open"
  | "rolling"
  | "upcoming"
  | "paused"
  | "closed"
  | "retired"
  | "confirm";

export type DeadlineKind = "fixed" | "monthly" | "quarterly" | "rolling" | "none";

export type ValueTier = "under-5k" | "5k-25k" | "25k-100k" | "100k-plus" | "varies";

export type EligibilityTag =
  | "us-small-business"
  | "bootstrapped"
  | "women-minority-veteran"
  | "state-local"
  | "global";

export type Program = {
  slug: string;
  name: string;
  organizer: string;
  officialUrl: string;
  rulesUrl?: string;
  type: ProgramType;
  status: ProgramStatus;
  awardLabel: string;
  awardMax: number | null;
  valueTier: ValueTier;
  eligibility: EligibilityTag[];
  eligibilitySummary: string;
  summary: string;
  deadlineKind: DeadlineKind;
  deadline: string | null;
  deadlineTime?: string;
  deadlineTimezone?: string;
  deadlineLabel: string;
  cycle: string;
  lastVerified: string;
  sourceNote: string;
  listed: boolean;
};

export type ResolvedProgram = Program & {
  nextDeadline: string | null;
  daysLeft: number | null;
  deadlineDisplay: string;
  closingThisWeek: boolean;
  closingThisMonth: boolean;
};

export type Partner = {
  id: string;
  name: string;
  blurb: string;
  url: string;
  cta: string;
};

export type PartnersFile = {
  disclosure: string;
  shopifyDisclosure: string;
  footerDisclosure: string;
  partners: Partner[];
};
