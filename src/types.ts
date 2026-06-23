// ─── Domain Types ─────────────────────────────────────────────────────────────

export type Gender = "male" | "female";

export interface SelfData {
  name: string;
  birthDay: string;
  birthMonth: string;
  birthYear: string;
  gender: Gender;
}

export interface FamilyMember {
  id: number;
  name: string;
  relation: string;
  birthDay: string;
  birthMonth: string;
  birthYear: string;
  gender: Gender;
  daysPerYear: number;
  hoursPerDay: number;
}

/** Draft state before an id is assigned */
export type FamilyMemberDraft = Omit<FamilyMember, "id">;

// ─── Computed Types ────────────────────────────────────────────────────────────

export interface FormattedTime {
  d: number;
  h: number;
  m: number;
  s: number;
}

export interface FamilyStats {
  birth: Date;
  memberDeath: Date;
  effectiveDeath: Date;
  yearsLeft: number;
  totalDays: number;
  totalHours: number;
  age: number;
  lifeExpectancy: number;
  pctRemaining: number;
}

export interface Holiday {
  month: number;
  day: number;
  label: string;
  icon: string;
}

export interface Milestone extends Holiday {
  value: number;
}
