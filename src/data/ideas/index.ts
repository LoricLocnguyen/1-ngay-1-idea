import type { CategoryId, IdeaItem } from "@/types/idea";
import { totHonIdeas } from "./cat1-tot-hon";
import { gioiHonIdeas } from "./cat2-gioi-hon";
import { thucTinhIdeas } from "./cat3-thuc-tinh";
import { anNoiIdeas } from "./cat4-an-noi";
import { healthyIdeas } from "./cat5-healthy";
import { gymIdeas } from "./cat6-gym";
import { vuiVeIdeas } from "./cat7-vui-ve";
import { sangTaoIdeas } from "./cat8-sang-tao";
import { quanHeIdeas } from "./cat9-quan-he";
import { tienBacIdeas } from "./cat10-tien-bac";

export const ALL_IDEAS: IdeaItem[] = [
  ...totHonIdeas,
  ...gioiHonIdeas,
  ...thucTinhIdeas,
  ...anNoiIdeas,
  ...healthyIdeas,
  ...gymIdeas,
  ...vuiVeIdeas,
  ...sangTaoIdeas,
  ...quanHeIdeas,
  ...tienBacIdeas,
];

export const IDEA_MAP: Map<string, IdeaItem> = new Map(
  ALL_IDEAS.map((idea) => [idea.id, idea])
);

export const IDEAS_BY_CATEGORY: Record<CategoryId, IdeaItem[]> = {
  "tot-hon": totHonIdeas,
  "gioi-hon": gioiHonIdeas,
  "thuc-tinh": thucTinhIdeas,
  "an-noi": anNoiIdeas,
  healthy: healthyIdeas,
  gym: gymIdeas,
  "vui-ve": vuiVeIdeas,
  "sang-tao": sangTaoIdeas,
  "quan-he": quanHeIdeas,
  "tien-bac": tienBacIdeas,
};
