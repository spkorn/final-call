import { useState, type FC, type ChangeEvent } from "react";
import type { SelfData, Gender } from "../types";
import styles from "./Form.module.css";

interface SelfFormProps {
  onNext: (data: SelfData) => void;
}

const GENDER_OPTIONS: [Gender, string][] = [
  ["male",   "♂ ชาย"],
  ["female", "♀ หญิง"],
];

const SelfForm: FC<SelfFormProps> = ({ onNext }) => {
  const [form, setForm] = useState<SelfData>({
    name: "", birthDay: "", birthMonth: "", birthYear: "", gender: "male",
  });

  const set = <K extends keyof SelfData>(k: K, v: SelfData[K]) =>
    setForm(f => ({ ...f, [k]: v }));

  const numericOnly = (e: ChangeEvent<HTMLInputElement>) =>
    e.target.value.replace(/\D/g, "");

  const valid =
    form.name.trim() !== "" &&
    parseInt(form.birthYear) > 2400 && parseInt(form.birthYear) < 2600 &&
    parseInt(form.birthDay) >= 1   && parseInt(form.birthDay) <= 31 &&
    parseInt(form.birthMonth) >= 1 && parseInt(form.birthMonth) <= 12;

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.stepLabel}>01 / ข้อมูลของคุณ</div>
        <h2 className={styles.title}>คุณเป็นใคร?</h2>

        <label className={styles.label}>ชื่อ (ชื่อจริง หรือชื่อเล่น)</label>
        <input
          className={styles.input}
          placeholder="เช่น สมชาย ใจดี"
          value={form.name}
          onChange={e => set("name", e.target.value)}
          autoFocus
        />

        <label className={styles.label}>เพศ</label>
        <div className={styles.genderRow}>
          {GENDER_OPTIONS.map(([g, label]) => (
            <button
              key={g}
              type="button"
              className={`${styles.genderBtn} ${form.gender === g ? styles.genderActive : ""}`}
              onClick={() => set("gender", g)}
            >
              {label}
            </button>
          ))}
        </div>

        <label className={styles.label}>วันเกิด (ปี พ.ศ.)</label>
        <div className={styles.dateRow}>
          <div className={styles.dateField}>
            <input className={styles.input} placeholder="วัน" maxLength={2}
              value={form.birthDay} onChange={e => set("birthDay", numericOnly(e))} />
            <span className={styles.dateHint}>วัน</span>
          </div>
          <div className={styles.dateField}>
            <input className={styles.input} placeholder="เดือน" maxLength={2}
              value={form.birthMonth} onChange={e => set("birthMonth", numericOnly(e))} />
            <span className={styles.dateHint}>เดือน</span>
          </div>
          <div className={`${styles.dateField} ${styles.yearField}`}>
            <input className={styles.input} placeholder="พ.ศ. เช่น 2534" maxLength={4}
              value={form.birthYear} onChange={e => set("birthYear", numericOnly(e))} />
            <span className={styles.dateHint}>ปี พ.ศ.</span>
          </div>
        </div>

        <div className={styles.btnRow}>
          <button
            className={styles.nextBtn}
            disabled={!valid}
            onClick={() => onNext(form)}
          >
            ถัดไป →
          </button>
        </div>
      </div>
    </div>
  );
};

export default SelfForm;
