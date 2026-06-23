# ☉ FINAL CALL — นับถอยหลังวันตาย

แอปนับถอยหลังชีวิตที่เหลืออยู่ เพื่อกระตุ้นให้คุณลงมือทำสิ่งสำคัญก่อนสายเกินไป

> "The trouble is, you think you have time." — Buddha

---

## Features

- **นับถอยหลังชีวิต** — คำนวณจากวันเกิดและอายุขัยเฉลี่ยของคนไทย (ชาย 72 / หญิง 78 ปี)
- **Milestones ที่เหลือ** — ปีใหม่ วันเกิด วันพ่อ วันแม่ สงกรานต์
- **เวลากับคนสำคัญ** — ใส่ข้อมูลครอบครัว คำนวณชั่วโมงที่เหลืออยู่ด้วยกัน
- **Glitch effects** — ให้รู้สึกว่าเวลากำลังหมดลง
- **ภาษาไทย** — รับวันเกิดแบบ พ.ศ.

---

## Getting Started

```bash
npm install
npm run dev
```

เปิด http://localhost:5173

### Build for Production
```bash
npm run build
```

---

## Project Structure

```
final-call/
├── src/
│   ├── components/
│   │   ├── Intro.jsx           # หน้าแรก
│   │   ├── Intro.module.css
│   │   ├── SelfForm.jsx        # กรอกข้อมูลตัวเอง
│   │   ├── FamilyForm.jsx      # เพิ่มคนในครอบครัว
│   │   ├── Form.module.css     # Shared form styles
│   │   ├── Result.jsx          # หน้าผลลัพธ์ + countdown
│   │   └── Result.module.css
│   ├── utils/
│   │   └── lifeCalc.js         # คำนวณอายุขัย, เวลา, milestones
│   ├── App.jsx                 # Routing ระหว่าง steps
│   ├── index.css               # Global styles + CSS variables
│   └── main.jsx
├── index.html
└── README.md
```

---

## Tech Stack

- React 18 + Vite
- CSS Modules
- ไม่มี external UI libraries

## Life Expectancy

ใช้ค่าเฉลี่ยอายุขัยของคนไทย (กรมอนามัย):
- ชาย: 72 ปี | หญิง: 78 ปี

---

## TypeScript

Project ใช้ TypeScript strict mode เต็มรูปแบบ

```bash
npm run type-check   # ตรวจ type errors
npm run build        # build production (includes tsc)
```

### Type Structure

```
src/types.ts          # Shared interfaces ทั้งหมด
  Gender              # "male" | "female"
  SelfData            # ข้อมูลตัวเอง
  FamilyMember        # สมาชิกครอบครัว + id
  FamilyMemberDraft   # draft ก่อนกดบันทึก (ไม่มี id)
  FamilyStats         # ผลคำนวณสถิติ
  FormattedTime       # { d, h, m, s }
  Holiday / Milestone # วันหยุดและ milestone
```
