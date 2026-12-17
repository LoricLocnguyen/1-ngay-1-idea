export type CategoryId =
  | "tot-hon"
  | "gioi-hon"
  | "thuc-tinh"
  | "an-noi"
  | "healthy"
  | "gym"
  | "vui-ve"
  | "sang-tao"
  | "quan-he"
  | "tien-bac";

export type Difficulty = "De" | "Vua" | "Kho" | "HuyenThoai";

export type EstimatedMinutes = 5 | 15 | 30 | 60;

export interface EasierVersion {
  title: string;
  description: string;
  steps: [string, string, string];
  estimatedMinutes: EstimatedMinutes;
  xp: number;
}

export interface IdeaItem {
  id: string;
  title: string;
  description: string;
  whyGood: string;
  steps: [string, string, string];
  estimatedMinutes: EstimatedMinutes;
  difficulty: Difficulty;
  xp: number;
  categoryId: CategoryId;
  tags: string[];
  easierVersion: EasierVersion;
}

export interface CategoryMeta {
  id: CategoryId;
  name: string;
  subtitle: string;
  statName: string;
  icon: string;
  color: string;
  badgeBg: string;
  gradient: string;
  description: string;
}

export type MoodPreset = "tired" | "bored" | "breakthrough";
