import { useState, useEffect, useRef, type FC, type CSSProperties } from "react";
import type { SelfData, FamilyMember, Milestone } from "../types";
import {
  parseThaiBirthDate, getDeathDate, getAge, secondsUntil, formatSeconds,
  countOccurrencesUntil, countBirthdaysUntil, formatThaiDate,
  getLifePctRemaining, computeFamilyStats, LIFE_EXPECTANCY, THAI_HOLIDAYS,
} from "../utils/lifeCalc";
import styles from "./Result.module.css";

// ─── Sub-components ───────────────────────────────────────────────────────────

interface CountdownBlockProps { label: string; value: string }
const CountdownBlock: FC<CountdownBlockProps> = ({ label, value }) => (
  <div className={styles.countUnit}>
    <div className={styles.countNum}>{value}</div>
    <div className={styles.countLabel}>{label}</div>
  </div>
);

interface ProgressBarProps { pct: number; color?: string }
const ProgressBar: FC<ProgressBarProps> = ({ pct, color = "var(--red)" }) => (
  <div className={styles.progressTrack}>
    <div
      className={styles.progressFill}
      style={{ width: `${pct}%`, background: color } as CSSProperties}
    />
  </div>
);

interface FamilyCardProps { member: FamilyMember; selfDeath: Date }
const FamilyCard: FC<FamilyCardProps> = ({ member, selfDeath }) => {
  const stats = computeFamilyStats(member, selfDeath);

  return (
    <div className={styles.familyCard}>
      <div className={styles.familyTop}>
        <div>
          <div className={styles.familyRelation}>{member.relation}</div>
          <div className={styles.familyName}>{member.name}</div>
          <div className={styles.familyMeta}>
            อายุ {stats.age} ปี · อายุขัยเฉลี่ย {stats.lifeExpectancy} ปี
          </div>
        </div>
        <div className={styles.familyHours}>
          <div className={styles.familyHoursNum}>{stats.totalHours.toLocaleString()}</div>
          <div className={styles.familyHoursLabel}>ชั่วโมงเหลืออยู่</div>
        </div>
      </div>

      <div className={styles.familyDetail}>
        พบกัน <strong>{member.daysPerYear} วัน/ปี</strong>{" · "}
        วันละ <strong>{member.hoursPerDay} ชม.</strong>{" · "}
        เหลืออีก <strong>~{stats.yearsLeft} ปี</strong>
        {" = "}
        <strong className={styles.highlightHours}>
          {stats.totalHours.toLocaleString()} ชั่วโมง
        </strong>
      </div>

      <ProgressBar pct={stats.pctRemaining} color="var(--orange)" />
      <div className={styles.familyProgressLabel}>
        อายุขัยของ{member.name}เหลือ {stats.pctRemaining.toFixed(1)}%
        <span className={styles.deathDate}>
          · วันสุดท้าย: {formatThaiDate(stats.memberDeath)}
        </span>
      </div>

      <div className={styles.urgency}>
        ⚡ อย่ารอ — {stats.totalHours.toLocaleString()} ชั่วโมงนี้คือทุกอย่างที่คุณมีกับ{member.name}
      </div>
    </div>
  );
};

// ─── Main Result Component ────────────────────────────────────────────────────

interface ResultProps {
  selfData: SelfData;
  family: FamilyMember[];
  onReset: () => void;
}

const Result: FC<ResultProps> = ({ selfData, family, onReset }) => {
  const [seconds, setSeconds] = useState(0);
  const [glitch, setGlitch] = useState(false);
  const tickRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const glitchRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const selfBirth = parseThaiBirthDate(selfData.birthDay, selfData.birthMonth, selfData.birthYear);
  const selfDeath = getDeathDate(selfBirth, selfData.gender);
  const selfAge   = getAge(selfBirth);
  const pctRemaining = getLifePctRemaining(selfBirth, selfDeath);

  useEffect(() => {
    setSeconds(secondsUntil(selfDeath));
    tickRef.current  = setInterval(() => setSeconds(secondsUntil(selfDeath)), 1000);
    glitchRef.current = setInterval(() => {
      setGlitch(true);
      setTimeout(() => setGlitch(false), 200);
    }, 9000);
    return () => {
      if (tickRef.current)  clearInterval(tickRef.current);
      if (glitchRef.current) clearInterval(glitchRef.current);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const time = formatSeconds(seconds);

  const milestones: Milestone[] = [
    ...THAI_HOLIDAYS.map(h => ({
      ...h,
      value: countOccurrencesUntil(selfDeath, h.month, h.day),
    })),
    {
      month: selfBirth.getMonth() + 1,
      day:   selfBirth.getDate(),
      label: "วันเกิด",
      icon:  "🎂",
      value: countBirthdaysUntil(selfBirth, selfDeath),
    },
  ];

  return (
    <div className={styles.result}>
      <div className={styles.noise} />

      <header className={styles.header}>
        <div>
          <h1 className={styles.name}>{selfData.name}</h1>
          <p className={styles.meta}>
            อายุ {selfAge} ปี · อายุขัยเฉลี่ย {LIFE_EXPECTANCY[selfData.gender]} ปี
          </p>
          <p className={styles.deathEstimate}>
            วันสุดท้ายโดยประมาณ:{" "}
            <span className={styles.deathDateRed}>{formatThaiDate(selfDeath)}</span>
          </p>
        </div>
        <div className={styles.eye}>☉</div>
      </header>

      <section className={`${styles.countdownSection} ${glitch ? styles.glitch : ""}`}>
        <div className={styles.sectionMicro}>เวลาที่เหลืออยู่</div>
        <div className={styles.countGrid}>
          <CountdownBlock label="วัน"      value={time.d.toLocaleString()} />
          <CountdownBlock label="ชั่วโมง"  value={String(time.h).padStart(2, "0")} />
          <CountdownBlock label="นาที"     value={String(time.m).padStart(2, "0")} />
          <CountdownBlock label="วินาที"   value={String(time.s).padStart(2, "0")} />
        </div>
        <div className={styles.progressWrapper}>
          <ProgressBar pct={pctRemaining} />
          <p className={styles.progressText}>เหลือ {pctRemaining.toFixed(2)}% ของชีวิต</p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionTitle}>⏳ เหลืออีกกี่ครั้ง?</div>
        <div className={styles.milestoneGrid}>
          {milestones.map(m => (
            <div key={m.label} className={styles.milestone}>
              <div className={styles.milestoneIcon}>{m.icon}</div>
              <div className={styles.milestoneNum}>{m.value}</div>
              <div className={styles.milestoneUnit}>ครั้ง</div>
              <div className={styles.milestoneLabel}>{m.label}</div>
            </div>
          ))}
        </div>
      </section>

      {family.length > 0 && (
        <section className={styles.section}>
          <div className={styles.sectionTitle}>❤️ เวลาที่เหลือกับคนสำคัญ</div>
          {family.map(m => (
            <FamilyCard key={m.id} member={m} selfDeath={selfDeath} />
          ))}
        </section>
      )}

      <div className={styles.quote}>
        "อย่ารอให้พร้อม อย่ารอให้ถึงเวลา<br />
        เพราะเวลาไม่เคยรอใคร"
      </div>

      <div className={styles.footer}>
        <button className={styles.resetBtn} onClick={onReset}>เริ่มต้นใหม่</button>
      </div>
    </div>
  );
};

export default Result;
