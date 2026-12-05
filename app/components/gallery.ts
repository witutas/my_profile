/* Certificates, competitions, camps and activities, sorted from PORTFOLIO_ตัวเต็ม.pptx.
   Images live in /public/images/awards/. */

export type GalleryCat = "award" | "competition" | "camp" | "cert" | "activity";
export type Level = "intl" | "national" | "regional" | "school" | "online";
type T = { th: string; en: string };

export interface GalleryItem {
  id: string;
  cat: GalleryCat;
  level?: Level;
  year?: string;
  title: T;
  meta: T;
  note?: T;
  images: string[];
  /** short label for the awards face of the 3D cube */
  cube?: T;
}

export const GALLERY_CATS: { key: GalleryCat; th: string; en: string; group: "main" | "extra" }[] = [
  { key: "competition", th: "การแข่งขัน", en: "Competitions", group: "main" },
  { key: "award", th: "รางวัล", en: "Awards", group: "main" },
  { key: "camp", th: "ค่ายและการอบรม", en: "Camps & Training", group: "main" },
  { key: "cert", th: "ใบรับรอง / คอร์สออนไลน์", en: "Certificates & Courses", group: "extra" },
  { key: "activity", th: "กิจกรรมและจิตอาสา", en: "Activities & Volunteering", group: "extra" },
];

export const LEVEL_LABEL: Record<Level, T> = {
  intl: { th: "นานาชาติ", en: "International" },
  national: { th: "ระดับชาติ", en: "National" },
  regional: { th: "ระดับภูมิภาค", en: "Regional" },
  school: { th: "ระดับโรงเรียน", en: "School" },
  online: { th: "ออนไลน์", en: "Online" },
};

const img = (id: string, n: number) => Array.from({ length: n }, (_, i) => `/images/awards/${id}-${i + 1}.jpg`);

export const GALLERY: GalleryItem[] = [
  /* ── Awards ── */
  {
    id: "aw-rmutsv-champ", cat: "award",
    title: { th: "ชนะเลิศ การแข่งขันเขียนโปรแกรมคอมพิวเตอร์", en: "1st Place, Computer Programming Contest" },
    meta: { th: "คณะวิทยาศาสตร์และเทคโนโลยี มทร.ศรีวิชัย", en: "Faculty of Science and Technology, RMUTSV" },
    images: img("aw-rmutsv-champ", 2),
    cube: { th: "ชนะเลิศ เขียนโปรแกรม มทร.ศรีวิชัย", en: "1st Place, Programming (RMUTSV)" },
  },
  {
    id: "aw-robot-gold", cat: "award",
    title: { th: "เหรียญทอง ชนะเลิศ การแข่งขันหุ่นยนต์", en: "Gold Medal, 1st Place, Robotics" },
    meta: { th: "การแข่งขันทักษะวิชาการ กลุ่มเครือข่ายห้องเรียนพิเศษ ม.ปลาย", en: "Academic contest, special-program school network (upper secondary)" },
    images: img("aw-robot-gold", 1),
    cube: { th: "เหรียญทอง ชนะเลิศ หุ่นยนต์", en: "Gold, 1st Place, Robotics" },
  },
  {
    id: "aw-rmutsv-bcg", cat: "award",
    title: { th: "รองชนะเลิศอันดับ 1 การสร้างโฮมเพจสไตล์ BCG", en: "1st Runner-up, BCG-Style Homepage" },
    meta: { th: "คณะวิทยาศาสตร์และเทคโนโลยี มทร.ศรีวิชัย", en: "Faculty of Science and Technology, RMUTSV" },
    images: img("aw-rmutsv-bcg", 1),
  },
  {
    id: "aw-fair31-code", cat: "award",
    title: { th: "เหรียญทอง รองชนะเลิศอันดับ 1 การเขียนโปรแกรมคอมพิวเตอร์", en: "Gold Medal, 1st Runner-up, Computer Programming" },
    meta: { th: "งานมหกรรมวิชาการมัธยมศึกษา ครั้งที่ 31", en: "31st Secondary School Academic Fair" },
    images: img("aw-fair31-code", 1),
  },
  {
    id: "aw-fair31-robot", cat: "award",
    title: { th: "เหรียญทอง รองชนะเลิศอันดับ 1 การแข่งขันหุ่นยนต์ระดับกลาง", en: "Gold Medal, 1st Runner-up, Intermediate Robotics" },
    meta: { th: "งานมหกรรมวิชาการมัธยมศึกษา ครั้งที่ 31", en: "31st Secondary School Academic Fair" },
    images: img("aw-fair31-robot", 1),
  },
  {
    id: "aw-fair30-code", cat: "award",
    title: { th: "เหรียญทอง รองชนะเลิศอันดับ 2 การเขียนโปรแกรมคอมพิวเตอร์", en: "Gold Medal, 2nd Runner-up, Computer Programming" },
    meta: { th: "งานมหกรรมวิชาการมัธยมศึกษา ครั้งที่ 30", en: "30th Secondary School Academic Fair" },
    images: img("aw-fair30-code", 1),
  },

  /* ── Competitions ── */
  {
    id: "cp-chainfusion", cat: "competition", level: "intl", year: "2024",
    title: { th: "Chain Fusion Hacker House @ Devcon SEA", en: "Chain Fusion Hacker House @ Devcon SEA" },
    meta: { th: "แฮกกาธอน กรุงเทพฯ", en: "Hackathon, Bangkok" },
    note: { th: "ทำ CareSync ระบบติดตามโรคระบาดด้วย AI บน ICP Blockchain", en: "Built CareSync, AI-based disease tracking on the ICP blockchain" },
    images: img("cp-chainfusion", 3),
    cube: { th: "Chain Fusion Hacker House", en: "Chain Fusion Hacker House" },
  },
  {
    id: "cp-asti", cat: "competition", level: "intl", year: "2023",
    title: { th: "ASTI Feynman Challenge 2023", en: "ASTI Feynman Challenge 2023" },
    meta: { th: "ประกวดนวัตกรรมด้านสิ่งแวดล้อม", en: "Environmental innovation contest" },
    note: { th: "นำเสนอโครงงานไอย์คีย์ Web 3.0 ขยะแลกโทเค็นดิจิทัล", en: "Presented Aiykey Web 3.0, a waste-for-token recycling project" },
    images: img("cp-asti", 6),
    cube: { th: "ASTI Feynman Challenge 2023", en: "ASTI Feynman Challenge 2023" },
  },
  {
    id: "cp-cyber", cat: "competition", level: "national", year: "2022–2023",
    title: { th: "Thailand Cyber Top Talent 2022 และ 2023", en: "Thailand Cyber Top Talent 2022 & 2023" },
    meta: { th: "จัดโดย สกมช. ร่วมกับ Huawei Thailand", en: "By NCSA Thailand and Huawei Thailand" },
    note: { th: "แข่ง CTF ด้านความมั่นคงปลอดภัยไซเบอร์", en: "Cybersecurity CTF competition" },
    images: img("cp-cyber", 3),
    cube: { th: "Thailand Cyber Top Talent", en: "Thailand Cyber Top Talent" },
  },
  {
    id: "cp-lego", cat: "competition", level: "regional", year: "2023",
    title: { th: "LEGO Robot Racing Car 2023", en: "LEGO Robot Racing Car 2023" },
    meta: { th: "รุ่นอายุไม่เกิน 19 ปี เซ็นทรัล หาดใหญ่", en: "Under-19, Central Hat Yai" },
    images: img("cp-lego", 4),
  },
  {
    id: "cp-kmutt", cat: "competition", year: "2565",
    title: { th: "แข่งขันแก้ปัญหาด้วยการเขียนโปรแกรมคอมพิวเตอร์ ม.ปลาย", en: "Programming Problem-Solving Contest (upper secondary)" },
    meta: { th: "คณะวิศวกรรมศาสตร์ มจธ.", en: "Faculty of Engineering, KMUTT" },
    images: img("cp-kmutt", 1),
  },

  /* ── Camps & training ── */
  {
    id: "km-posn", cat: "camp", level: "national", year: "2564–2565",
    title: { th: "ค่ายโอลิมปิกวิชาการ สอวน. คอมพิวเตอร์ ค่าย 1 และ 2", en: "POSN Computer Olympiad Camps 1 & 2" },
    meta: { th: "ศูนย์ ม.วลัยลักษณ์", en: "Walailak University centre" },
    note: { th: "ค่าย 1 ปีการศึกษา 2564 และค่าย 1–2 ปีการศึกษา 2565 ฝึกเขียนโปรแกรม C/C++ เชิงลึก", en: "Camp 1 in 2021 and Camps 1–2 in 2022, in-depth C/C++ training" },
    images: img("km-posn", 6),
    cube: { th: "ค่าย สอวน. คอมพิวเตอร์ 1 & 2", en: "POSN Computer Camps 1 & 2" },
  },
  {
    id: "km-robot-training", cat: "camp", level: "school",
    title: { th: "อบรมการเขียนโปรแกรมควบคุมหุ่นยนต์", en: "Robot Programming Training" },
    meta: { th: "โรงเรียนเตรียมอุดมศึกษาภาคใต้", en: "Triam Udom Suksa School of the South" },
    images: ["/images/awards/km-robot-training-1.jpg", "/images/awards/km-robot-training-3.jpg"],
  },
  {
    id: "km-science-psu", cat: "camp",
    title: { th: "อบรมเชิงปฏิบัติการกระบวนการทางวิทยาศาสตร์", en: "Scientific Process Workshop" },
    meta: { th: "มหาวิทยาลัยสงขลานครินทร์", en: "Prince of Songkla University" },
    images: img("km-science-psu", 1),
  },
  {
    id: "km-c-training", cat: "camp", level: "school",
    title: { th: "อบรมการเขียนโปรแกรมภาษาซี", en: "C Programming Training" },
    meta: { th: "โรงเรียนเตรียมอุดมศึกษาภาคใต้", en: "Triam Udom Suksa School of the South" },
    images: img("km-c-training", 1),
  },
  {
    id: "km-gsp", cat: "camp", level: "school",
    title: { th: "อบรมโปรแกรม GSP", en: "GSP (Geometer's Sketchpad) Training" },
    meta: { th: "ทำโจทย์คณิตศาสตร์ประยุกต์กับโปรแกรม GSP", en: "Applied maths problems with GSP" },
    images: img("km-gsp", 1),
  },
  {
    id: "km-english", cat: "camp", level: "school",
    title: { th: "ค่ายพัฒนาภาษาอังกฤษ “Wake Your English Up!”", en: "English Camp “Wake Your English Up!”" },
    meta: { th: "โรงเรียนเตรียมอุดมศึกษาภาคใต้", en: "Triam Udom Suksa School of the South" },
    images: img("km-english", 1),
  },

  /* ── Certificates & online courses ── */
  {
    id: "ce-google", cat: "cert", level: "online",
    title: { th: "Google AI Essentials", en: "Google AI Essentials" },
    meta: { th: "Google · Coursera", en: "Google · Coursera" },
    images: img("ce-google", 1),
  },
  {
    id: "ce-chula-proto", cat: "cert", level: "online",
    title: { th: "การสร้างต้นแบบแอปพลิเคชัน (Prototyping Applications)", en: "Prototyping Applications" },
    meta: { th: "CHULA MOOC จุฬาลงกรณ์มหาวิทยาลัย", en: "CHULA MOOC, Chulalongkorn University" },
    images: img("ce-chula-proto", 1),
  },
  {
    id: "ce-thaimooc-c", cat: "cert", level: "online",
    title: { th: "การเขียนโปรแกรมคอมพิวเตอร์พื้นฐานด้วยภาษาซี", en: "Basic Computer Programming in C" },
    meta: { th: "Thai MOOC · มจธ.", en: "Thai MOOC · KMUTT" },
    images: img("ce-thaimooc-c", 2),
  },
  {
    id: "ce-chula-cpr", cat: "cert", level: "online",
    title: { th: "การช่วยฟื้นคืนชีพขั้นพื้นฐาน (Basic Life Support)", en: "Basic Life Support (CPR)" },
    meta: { th: "CHULA MOOC จุฬาลงกรณ์มหาวิทยาลัย", en: "CHULA MOOC, Chulalongkorn University" },
    images: img("ce-chula-cpr", 1),
  },
  {
    id: "ce-leadership", cat: "cert",
    title: { th: "อบรมผู้นำการเรียนรู้เพื่อขับเคลื่อนการเปลี่ยนแปลงในยุคดิจิทัล", en: "Learning Leadership for the Digital Era" },
    meta: { th: "การอบรมผู้นำ", en: "Leadership training" },
    images: img("ce-leadership", 1),
  },

  /* ── Activities & volunteering ── */
  {
    id: "ac-sme-openhouse", cat: "activity",
    title: { th: "ผู้จัดกิจกรรมและวิทยากร SME เปิดบ้าน “ต่อยอดความรู้ ขยายสู่น้อง”", en: "Organiser & Speaker, SME Open House Learning Bases" },
    meta: { th: "สอนน้องโรงเรียนเทศบาลปากพูน", en: "Taught students at Pak Phun Municipal School" },
    images: img("ac-sme-openhouse", 1),
  },
  {
    id: "ac-environment", cat: "activity",
    title: { th: "ปลูกป่าและทำฝายกั้นน้ำ", en: "Reforestation & Check-Dam Building" },
    meta: { th: "อ.นบพิตำ และสวนสาธารณะบ้านนาแงะ จ.นครศรีธรรมราช", en: "Nopphitam and Ban Na Ngae, Nakhon Si Thammarat" },
    images: img("ac-environment", 4),
  },
  {
    id: "ac-temple", cat: "activity",
    title: { th: "จิตอาสาทำความสะอาดวัดพระธาตุเมืองคอน", en: "Volunteer Clean-up, Wat Phra Mahathat" },
    meta: { th: "โครงการ SME จ.นครศรีธรรมราช", en: "SME programme, Nakhon Si Thammarat" },
    images: img("ac-temple", 3),
  },
  {
    id: "ac-ethics", cat: "activity",
    title: { th: "ค่ายคุณธรรม กระทรวงวัฒนธรรม และ “กล้าดี SME บ่มเพาะต้นกล้าคุณธรรม”", en: "Ethics Camps, Ministry of Culture & SME Programme" },
    meta: { th: "พอเพียง วินัย สุจริต จิตอาสา", en: "Sufficiency, discipline, integrity, volunteering" },
    images: img("ac-ethics", 5),
  },
];
