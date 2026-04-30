export type Lang = "th" | "en";

export interface Project {
  org: string;
  title: string;
  desc: string;
  link?: string;
  linkLabel?: string;
  m1?: string; ml1?: string;
  m2?: string; ml2?: string;
  m3?: string; ml3?: string;
}

export interface Award {
  year: string;
  title: string;
  desc: string;
  badge: string;
  col: string;
  bc: string;
}

export interface EduItem {
  badge: string;
  level: string;
  status: string;
  statusType: "current" | "done";
  inst: string;
  instEn: string;
  deg: string;
  det: string;
  period: string;
  badgeColor?: string;
}

export interface Skill {
  icon: string;
  name: string;
  type: string;
}

export interface Content {
  nav: string[];
  available: string;
  roles: string[];
  bio: string;
  secProj: string;
  projTitle: string;
  proj: Project[];
  secAward: string;
  awardTitle: string;
  awardSub: string;
  awards: Award[];
  secEdu: string;
  eduTitle: string;
  edu: EduItem[];
  skillsLabel: string;
  skills: Skill[];
  btnNext: string[];
  btnPrev: string[];
}

export interface PageProps {
  lang: Lang;
  page: number;
  goPage: (n: number) => void;
}
