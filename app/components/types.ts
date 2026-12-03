export type Lang = "th" | "en";

export type ProjIcon = "network" | "chain" | "code" | "cpu" | "sprout" | "chart";

export interface Project {
  org: string;
  title: string;
  desc: string;
  points?: string[];
  stats?: Stat[];
  tags: string[];
  icon: ProjIcon;
  link?: string;
  linkLabel?: string;
  featured?: boolean;
  dark?: boolean;
}

export interface Stat {
  val: string;
  lbl: string;
}

export interface ExpGroup {
  heading: string;
  points: string[];
}

export interface Experience {
  role: string;
  company: string;
  short: string;
  period: string;
  summary: string;
  groups: ExpGroup[];
  tags: string[];
  stats: Stat[];
  accent: string;
  link?: string;
  linkLabel?: string;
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

export type SkillKey = "data" | "backend" | "frontend" | "tools";

export interface SkillGroup {
  key: SkillKey;
  title: string;
  short: string;
  subtitle: string;
  items: string[];
}

export interface Content {
  chapters: string[];
  heroCta: string;
  heroContact: string;
  intros: { exp: string; proj: string; awards: string; edu: string; skills: string; contact: string };
  scrollHint: string;
  dragHint: string;
  themeLight: string;
  themeDark: string;
  loading: string;
  nav: string[];
  available: string;
  roles: string[];
  bio: string;
  stats: Stat[];
  cubeHint: string;
  cubeProfile: string;
  cubeExp: string;
  cubeRole: string;
  secExp: string;
  expTitle: string;
  expSub: string;
  exp: Experience[];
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
  skillGroups: SkillGroup[];
  otherSkillsLabel: string;
  otherSkills: Skill[];
  btnNext: string[];
  btnPrev: string[];
}

export interface PageProps {
  lang: Lang;
  page: number;
  goPage: (n: number) => void;
}
