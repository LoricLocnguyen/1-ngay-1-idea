import type {
  CategoryId,
  Difficulty,
  EstimatedMinutes,
  IdeaItem,
} from "@/types/idea";

export const XP_BY_DIFFICULTY: Record<Difficulty, number> = {
  De: 50,
  Vua: 100,
  Kho: 180,
  HuyenThoai: 300,
};

export const EASIER_XP_BY_DIFFICULTY: Record<Difficulty, number> = {
  De: 30,
  Vua: 60,
  Kho: 110,
  HuyenThoai: 180,
};

export interface RawIdeaTuple {
  t: string; // title
  d: string; // description
  w: string; // whyGood
  s: [string, string, string]; // steps
  m: EstimatedMinutes; // estimatedMinutes
  df: Difficulty; // difficulty
  tg: string[]; // tags
  et?: string; // custom easier title
  ed?: string; // custom easier desc
  es?: [string, string, string]; // custom easier steps
}

export function buildCategoryIdeas(
  categoryId: CategoryId,
  items: RawIdeaTuple[]
): IdeaItem[] {
  return items.map((item, idx) => {
    const num = String(idx + 1).padStart(3, "0");
    const easierMin: EstimatedMinutes =
      item.m >= 60 ? 30 : item.m >= 30 ? 15 : 5;
    return {
      id: `${categoryId}-${num}`,
      title: item.t,
      description: item.d,
      whyGood: item.w,
      steps: item.s,
      estimatedMinutes: item.m,
      difficulty: item.df,
      xp: XP_BY_DIFFICULTY[item.df],
      categoryId,
      tags: item.tg,
      easierVersion: {
        title: item.et ?? `Phiên bản nhẹ: ${item.t}`,
        description:
          item.ed ??
          `Thu gọn quy mô để dễ bắt đầu ngay hôm nay: ${item.d}`,
        steps: item.es ?? [
          `Chuẩn bị nhanh trong 1 phút cho mục tiêu: ${item.t}`,
          `Thực hiện phần cốt lõi nhất trong khoảng ${easierMin} phút`,
          `Ghi lại 1 câu ngắn cảm nhận sau khi hoàn thành`,
        ],
        estimatedMinutes: easierMin,
        xp: EASIER_XP_BY_DIFFICULTY[item.df],
      },
    };
  });
}
