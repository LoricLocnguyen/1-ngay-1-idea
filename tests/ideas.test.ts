import assert from "node:assert/strict";
import { CATEGORIES } from "../src/data/categories";
import { ALL_IDEAS, IDEAS_BY_CATEGORY } from "../src/data/ideas";

console.log("=== KIỂM TRA KHO DỮ LIỆU IDEA ===");
console.log(`Tổng số Idea: ${ALL_IDEAS.length}`);

// 1. Tổng số > 1.000
assert.ok(
  ALL_IDEAS.length > 1000,
  `Tổng số idea phải > 1.000, hiện tại là ${ALL_IDEAS.length}`
);

// 2. 10 danh mục, mỗi danh mục >= 100
assert.equal(CATEGORIES.length, 10, "Phải có đúng 10 danh mục");
for (const cat of CATEGORIES) {
  const list = IDEAS_BY_CATEGORY[cat.id];
  console.log(` - ${cat.id} (${cat.name}): ${list.length} idea`);
  assert.ok(
    list.length >= 100,
    `Danh mục ${cat.id} chỉ có ${list.length} idea, yêu cầu >= 100`
  );
}

// 3. Không trùng ID, không trùng tiêu đề, không biến thể chỉ đổi số
const seenIds = new Set<string>();
const seenTitles = new Set<string>();
const seenSkeletons = new Set<string>();

const validMinutes = new Set([5, 15, 30, 60]);
const validDiffs = new Set(["De", "Vua", "Kho", "HuyenThoai"]);

for (const idea of ALL_IDEAS) {
  assert.ok(idea.id && idea.id.trim().length > 0, "Thiếu id");
  assert.ok(!seenIds.has(idea.id), `Trùng id: ${idea.id}`);
  seenIds.add(idea.id);

  const normTitle = idea.title.trim().toLowerCase().replace(/\s+/g, " ");
  assert.ok(normTitle.length > 5, `Tiêu đề quá ngắn: ${idea.id}`);
  assert.ok(!seenTitles.has(normTitle), `Trùng tiêu đề: "${idea.title}" (${idea.id})`);
  seenTitles.add(normTitle);

  const skeleton = normTitle.replace(/\d+/g, "#");
  assert.ok(
    !seenSkeletons.has(skeleton),
    `Phát hiện tiêu đề chỉ đổi con số: "${idea.title}" (${idea.id})`
  );
  seenSkeletons.add(skeleton);

  assert.ok(idea.description.trim().length > 10, `Thiếu description: ${idea.id}`);
  assert.ok(idea.whyGood.trim().length > 10, `Thiếu whyGood: ${idea.id}`);
  assert.equal(idea.steps.length, 3, `Phải có đúng 3 bước: ${idea.id}`);
  idea.steps.forEach((step, idx) => {
    assert.ok(step.trim().length > 3, `Bước ${idx + 1} rỗng ở ${idea.id}`);
  });

  assert.ok(validMinutes.has(idea.estimatedMinutes), `Thời gian không hợp lệ ở ${idea.id}`);
  assert.ok(validDiffs.has(idea.difficulty), `Độ khó không hợp lệ ở ${idea.id}`);
  assert.ok(idea.xp > 0, `XP phải > 0 ở ${idea.id}`);
  assert.ok(idea.tags.length > 0, `Thiếu tags ở ${idea.id}`);

  // Easier version checks
  assert.ok(idea.easierVersion, `Thiếu easierVersion ở ${idea.id}`);
  assert.ok(idea.easierVersion.title.trim().length > 3, `Thiếu easierVersion.title ở ${idea.id}`);
  assert.ok(idea.easierVersion.description.trim().length > 5, `Thiếu easierVersion.description ở ${idea.id}`);
  assert.equal(idea.easierVersion.steps.length, 3, `easierVersion phải có 3 bước ở ${idea.id}`);
  assert.ok(idea.easierVersion.xp > 0 && idea.easierVersion.xp <= idea.xp, `easierVersion.xp không hợp lệ ở ${idea.id}`);
}

console.log("✅ TẤT CẢ KIỂM TRA KHO IDEA ĐỀU ĐẠT!");
