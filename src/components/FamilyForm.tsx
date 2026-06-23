import { useState, type FC, type ChangeEvent } from "react";
import type { SelfData, FamilyMember, FamilyMemberDraft, Gender } from "../types";
import { RELATION_TYPES, computeFamilyStats, parseThaiBirthDate, getDeathDate } from "../utils/lifeCalc";
import styles from "./Form.module.css";

interface FamilyFormProps {
  selfData: SelfData;
  onNext: (family: FamilyMember[]) => void;
  onBack: () => void;
}

const EMPTY_DRAFT: FamilyMemberDraft = {
  name: "", relation: "พ่อ", birthDay: "", birthMonth: "", birthYear: "",
  gender: "male", daysPerYear: 2, hoursPerDay: 8,
};

const GENDER_OPTIONS: [Gender, string][] = [
  ["male",   "♂ ชาย"],
  ["female", "♀ หญิง"],
];

const FamilyForm: FC<FamilyFormProps> = ({ selfData, onNext, onBack }) => {
  const [family, setFamily] = useState<FamilyMember[]>([]);
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState<FamilyMemberDraft>({ ...EMPTY_DRAFT });

  const selfBirth = parseThaiBirthDate(selfData.birthDay, selfData.birthMonth, selfData.birthYear);
  const selfDeath = getDeathDate(selfBirth, selfData.gender);

  const setD = <K extends keyof FamilyMemberDraft>(k: K, v: FamilyMemberDraft[K]) =>
    setDraft(d => ({ ...d, [k]: v }));

  const numericOnly = (e: ChangeEvent<HTMLInputElement>) => e.target.value.replace(/\D/g, "");

  const validDraft =
    draft.name.trim() !== "" &&
    draft.birthDay !== "" && draft.birthMonth !== "" &&
    parseInt(draft.birthYear) > 2400;

  function addMember() {
    if (!validDraft) return;
    setFamily(f => [...f, { ...draft, id: Date.now() }]);
    setDraft({ ...EMPTY_DRAFT });
    setAdding(false);
  }

  function removeMember(id: number) {
    setFamily(f => f.filter(m => m.id !== id));
  }

  function cancelAdding() {
    setAdding(false);
    setDraft({ ...EMPTY_DRAFT });
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.stepLabel}>02 / คนสำคัญในชีวิต</div>
        <h2 className={styles.title}>ใครสำคัญในชีวิตคุณ?</h2>
        <p className={styles.subtitle}>เพิ่มคนที่คุณอยากรู้ว่าเหลือเวลาอยู่ด้วยกันอีกเท่าไหร่</p>

        <div className={styles.memberList}>
          {family.map(m => {
            const stats = computeFamilyStats(m, selfDeath);
            return (
              <div key={m.id} className={styles.memberChip}>
                <span className={styles.chipRelation}>{m.relation}</span>
                <span className={styles.chipName}>{m.name}</span>
                <span className={styles.chipHours}>{stats.totalHours.toLocaleString()} ชม.</span>
                <button className={styles.removeBtn} onClick={() => removeMember(m.id)}>✕</button>
              </div>
            );
          })}
        </div>

        {adding ? (
          <div className={styles.addForm}>
            <div className={styles.dateRow}>
              <div className={styles.dateField}>
                <select className={styles.input} value={draft.relation}
                  onChange={e => setD("relation", e.target.value)}>
                  {RELATION_TYPES.map(r => <option key={r}>{r}</option>)}
                </select>
                <span className={styles.dateHint}>ความสัมพันธ์</span>
              </div>
              <div className={`${styles.dateField} ${styles.yearField}`}>
                <input className={styles.input} placeholder="ชื่อ"
                  value={draft.name} onChange={e => setD("name", e.target.value)} autoFocus />
                <span className={styles.dateHint}>ชื่อ</span>
              </div>
            </div>

            <label className={styles.label}>เพศ</label>
            <div className={styles.genderRow}>
              {GENDER_OPTIONS.map(([g, label]) => (
                <button key={g} type="button"
                  className={`${styles.genderBtn} ${draft.gender === g ? styles.genderActive : ""}`}
                  onClick={() => setD("gender", g)}>
                  {label}
                </button>
              ))}
            </div>

            <label className={styles.label}>วันเกิด (ปี พ.ศ.)</label>
            <div className={styles.dateRow}>
              <div className={styles.dateField}>
                <input className={styles.input} placeholder="วัน" maxLength={2}
                  value={draft.birthDay} onChange={e => setD("birthDay", numericOnly(e))} />
                <span className={styles.dateHint}>วัน</span>
              </div>
              <div className={styles.dateField}>
                <input className={styles.input} placeholder="เดือน" maxLength={2}
                  value={draft.birthMonth} onChange={e => setD("birthMonth", numericOnly(e))} />
                <span className={styles.dateHint}>เดือน</span>
              </div>
              <div className={`${styles.dateField} ${styles.yearField}`}>
                <input className={styles.input} placeholder="พ.ศ. เช่น 2500" maxLength={4}
                  value={draft.birthYear} onChange={e => setD("birthYear", numericOnly(e))} />
                <span className={styles.dateHint}>ปี พ.ศ.</span>
              </div>
            </div>

            <div className={styles.twoCol}>
              <div>
                <label className={styles.label}>พบกันกี่วัน / ปี</label>
                <input className={styles.input} type="number" min={1} max={365}
                  value={draft.daysPerYear}
                  onChange={e => setD("daysPerYear", parseInt(e.target.value) || 1)} />
              </div>
              <div>
                <label className={styles.label}>วันละกี่ชั่วโมง</label>
                <input className={styles.input} type="number" min={1} max={24}
                  value={draft.hoursPerDay}
                  onChange={e => setD("hoursPerDay", parseInt(e.target.value) || 1)} />
              </div>
            </div>

            <div className={styles.btnRow}>
              <button className={styles.cancelBtn} onClick={cancelAdding}>ยกเลิก</button>
              <button className={styles.nextBtn} disabled={!validDraft} onClick={addMember}>เพิ่ม ✓</button>
            </div>
          </div>
        ) : (
          <button className={styles.addBtn} onClick={() => setAdding(true)}>
            + เพิ่มคนสำคัญ
          </button>
        )}

        <div className={styles.btnRow} style={{ marginTop: 32 }}>
          <button className={styles.backBtn} onClick={onBack}>← กลับ</button>
          <button className={styles.nextBtn} onClick={() => onNext(family)}>
            {family.length === 0 ? "ข้ามไปดูผลลัพธ์ →" : `ดูผลลัพธ์ (${family.length} คน) →`}
          </button>
        </div>
      </div>
    </div>
  );
};

export default FamilyForm;
