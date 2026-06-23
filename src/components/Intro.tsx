import type { FC } from "react";
import styles from "./Intro.module.css";

interface IntroProps {
  onStart: () => void;
}

const Intro: FC<IntroProps> = ({ onStart }) => (
  <div className={styles.intro}>
    <div className={styles.noise} />
    <div className={styles.scanline} />
    <div className={styles.content}>
      <div className={styles.eye}>☉</div>
      <h1 className={styles.title}>FINAL CALL</h1>
      <div className={styles.titleUnderline} />
      <p className={styles.sub}>
        เวลาของคุณกำลังนับถอยหลัง<br />
        ทุกวินาทีที่ผ่านไป ไม่มีวันคืนกลับ
      </p>
      <blockquote className={styles.quote}>
        "The trouble is, you think you have time."
        <cite>— Buddha</cite>
      </blockquote>
      <button className={styles.startBtn} onClick={onStart}>
        <span>เริ่มนับเวลา</span>
        <span className={styles.arrow}>→</span>
      </button>
      <p className={styles.disclaimer}>
        คำนวณจากอายุขัยเฉลี่ยของคนไทย · ชาย 72 ปี / หญิง 78 ปี
      </p>
    </div>
  </div>
);

export default Intro;
