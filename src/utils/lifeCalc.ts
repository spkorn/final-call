import type { Gender, FamilyMember, FamilyStats, FormattedTime, Holiday } from "../types";

// ─── Constants ────────────────────────────────────────────────────────────────

export const LIFE_EXPECTANCY: Record<Gender, number> = { male: 72, female: 78 };

export const RELATION_TYPES: string[] = [
  "พ่อ", "แม่", "ลูก", "แฟน", "เพื่อนซี้",
  "ปู่", "ย่า", "ตา", "ยาย", "พี่", "น้อง", "กง", "อา", "ลุง", "อื่นๆ",
];

export const THAI_HOLIDAYS: Holiday[] = [
  { month: 1,  day: 1,  label: "ปีใหม่",   icon: "🎆" },
  { month: 4,  day: 13, label: "สงกรานต์", icon: "💦" },
  { month: 8,  day: 12, label: "วันแม่",   icon: "👩" },
  { month: 12, day: 5,  label: "วันพ่อ",   icon: "👨" },
];

// ─── Date Helpers ─────────────────────────────────────────────────────────────

/** Convert Buddhist Era (พ.ศ.) strings to a JS Date */
export function parseThaiBirthDate(day: string, month: string, year: string): Date {
  return new Date(parseInt(year) - 543, parseInt(month) - 1, parseInt(day));
}

export function getAge(birthDate: Date): number {
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const m = today.getMonth() - birthDate.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) age--;
  return age;
}

export function getDeathDate(birthDate: Date, gender: Gender): Date {
  const death = new Date(birthDate);
  death.setFullYear(death.getFullYear() + LIFE_EXPECTANCY[gender]);
  return death;
}

// ─── Time Calculation ─────────────────────────────────────────────────────────

export function secondsUntil(target: Date): number {
  return Math.max(0, Math.floor((target.getTime() - Date.now()) / 1000));
}

export function formatSeconds(totalSeconds: number): FormattedTime {
  const d = Math.floor(totalSeconds / 86400);
  const h = Math.floor((totalSeconds % 86400) / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  return { d, h, m, s };
}

// ─── Occurrence Counting ──────────────────────────────────────────────────────

export function countOccurrencesUntil(deathDate: Date, month: number, day: number): number {
  const now = new Date();
  let count = 0;
  let year = now.getFullYear();
  while (true) {
    const d = new Date(year, month - 1, day);
    if (d > deathDate) break;
    if (d > now) count++;
    year++;
    if (year > deathDate.getFullYear() + 2) break;
  }
  return count;
}

export function countBirthdaysUntil(birthDate: Date, deathDate: Date): number {
  return countOccurrencesUntil(deathDate, birthDate.getMonth() + 1, birthDate.getDate());
}

// ─── Formatting ───────────────────────────────────────────────────────────────

export function formatThaiDate(date: Date): string {
  return date.toLocaleDateString("th-TH", { year: "numeric", month: "long", day: "numeric" });
}

export function getLifePctRemaining(birthDate: Date, deathDate: Date): number {
  const totalLife = deathDate.getTime() - birthDate.getTime();
  const remaining = deathDate.getTime() - Date.now();
  return Math.max(0, Math.min(100, (remaining / totalLife) * 100));
}

// ─── Family Stats ─────────────────────────────────────────────────────────────

export function computeFamilyStats(member: FamilyMember, selfDeathDate: Date | null): FamilyStats {
  const birth = parseThaiBirthDate(member.birthDay, member.birthMonth, member.birthYear);
  const memberDeath = getDeathDate(birth, member.gender);
  const effectiveDeath =
    selfDeathDate && memberDeath > selfDeathDate ? selfDeathDate : memberDeath;
  const yearsLeft = Math.max(0, effectiveDeath.getFullYear() - new Date().getFullYear());
  const totalDays = yearsLeft * (member.daysPerYear || 2);
  const totalHours = totalDays * (member.hoursPerDay || 8);

  return {
    birth,
    memberDeath,
    effectiveDeath,
    yearsLeft,
    totalDays,
    totalHours,
    age: getAge(birth),
    lifeExpectancy: LIFE_EXPECTANCY[member.gender],
    pctRemaining: getLifePctRemaining(birth, memberDeath),
  };
}
