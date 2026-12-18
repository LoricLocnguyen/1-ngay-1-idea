import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";

const EDGE_PATH = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const PORT = 9225;
const APP_URL = "http://localhost:3030";
const SHOT_DIR =
  "C:/Users/Thamistore/.gemini/antigravity-cli/brain/c0def14b-7e3d-4a5a-897b-9cb3c11451ac/screenshots";

fs.mkdirSync(SHOT_DIR, { recursive: true });

const edgeProcess = spawn(
  EDGE_PATH,
  [
    "--headless=new",
    "--disable-gpu",
    `--remote-debugging-port=${PORT}`,
    "--no-first-run",
    "--no-default-browser-check",
    "about:blank",
  ],
  { stdio: "ignore" }
);

await new Promise((r) => setTimeout(r, 1500));

const targetsRes = await fetch(`http://localhost:${PORT}/json`);
const targets = await targetsRes.json();
const wsUrl = targets.find((t) => t.type === "page")?.webSocketDebuggerUrl;
if (!wsUrl) throw new Error("Failed to get CDP WebSocket URL");

const ws = new WebSocket(wsUrl);
let msgId = 1;
const callbacks = new Map();
const consoleErrors = [];
const pageErrors = [];

ws.onmessage = (event) => {
  const data = JSON.parse(event.data);
  if (data.id && callbacks.has(data.id)) {
    callbacks.get(data.id)(data);
    callbacks.delete(data.id);
  } else if (data.method === "Runtime.consoleAPICalled" && data.params?.type === "error") {
    consoleErrors.push(JSON.stringify(data.params.args));
  } else if (data.method === "Runtime.exceptionThrown") {
    pageErrors.push(JSON.stringify(data.params.exceptionDetails));
  }
};

function send(method, params = {}) {
  return new Promise((resolve) => {
    const id = msgId++;
    callbacks.set(id, resolve);
    ws.send(JSON.stringify({ id, method, params }));
  });
}

await new Promise((r) => (ws.onopen = r));
await send("Page.enable");
await send("Runtime.enable");

async function evalJs(expr) {
  const res = await send("Runtime.evaluate", {
    expression: expr,
    returnByValue: true,
    awaitPromise: true,
  });
  if (res.result?.exceptionDetails) {
    throw new Error("JS Exception: " + JSON.stringify(res.result.exceptionDetails));
  }
  return res.result?.result?.value;
}

async function setViewport(width, height, mobile) {
  await send("Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor: mobile ? 2 : 1,
    mobile,
  });
  await new Promise((r) => setTimeout(r, 350));
}

async function takeShot(filename) {
  const shot = await send("Page.captureScreenshot", { format: "png" });
  const fullPath = path.join(SHOT_DIR, filename);
  fs.writeFileSync(fullPath, Buffer.from(shot.result.data, "base64"));
  console.log("Saved screenshot:", fullPath);
}

async function clickButtonByText(textSubstring) {
  // Wait until the matching button is visible AND enabled (app sets disabled while a request is in flight)
  let clicked = false;
  for (let attempt = 0; attempt < 50 && !clicked; attempt++) {
    clicked = await evalJs(`(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      const target = btns.find(b => b.innerText && b.innerText.includes(${JSON.stringify(textSubstring)}) && b.offsetParent !== null && !b.disabled);
      if (!target) return false;
      target.click();
      return true;
    })()`);
    if (!clicked) await new Promise((r) => setTimeout(r, 100));
  }
  assert.equal(clicked, true, `Không tìm thấy nút chứa text: ${textSubstring}`);
}

let preTestBackup = null;
try {
  // Snapshot existing DB state before running isolated E2E verification
  const backupRes = await fetch(`${APP_URL}/api/dev/backup`);
  assert.equal(backupRes.ok, true, "Backup API phải thành công");
  preTestBackup = await backupRes.json();

  // Ensure clean 0 state via API before starting E2E verification
  const resetRes = await fetch(`${APP_URL}/api/dev/reset`, { method: "POST" });
  assert.equal(resetRes.ok, true, "Reset API phải thành công");

  // 1. Open Home screen (Desktop & Mobile)
  await setViewport(1280, 850, false);
  await send("Page.navigate", { url: APP_URL });
  await new Promise((r) => setTimeout(r, 1500));

  const homeText = await evalJs("document.body.innerText");
  assert.ok(homeText.includes("1 NGÀY 1 IDEA"), "Thiếu tiêu đề app 1 NGÀY 1 IDEA");
  assert.ok(homeText.includes("Cuộc đời thú vị hơn mỗi ngày"), "Thiếu slogan Cuộc đời thú vị hơn mỗi ngày");
  assert.ok(homeText.includes("RANDOM IDEA HÔM NAY"), "Thiếu nút Random Idea");
  assert.ok(homeText.includes("1.051"), "Thiếu hiển thị tổng 1.051 idea");
  assert.ok(homeText.includes("0 ngày"), "Streak ban đầu phải là 0 ngày");

  const overflowDesktopHome = await evalJs("document.documentElement.scrollWidth > window.innerWidth");
  assert.equal(overflowDesktopHome, false, "Desktop home bị tràn ngang");
  await takeShot("01-home-desktop.png");

  await setViewport(390, 844, true);
  const overflowMobileHome = await evalJs("document.documentElement.scrollWidth > window.innerWidth");
  assert.equal(overflowMobileHome, false, "Mobile home bị tràn ngang");
  await takeShot("01-home-mobile.png");

  // 2. Draw daily mission -> verify lock across reload
  await setViewport(1280, 850, false);
  await clickButtonByText("RANDOM IDEA HÔM NAY");
  await new Promise((r) => setTimeout(r, 1300));

  const drawnTitle = await evalJs("document.querySelector('h2')?.innerText?.trim()");
  assert.ok(drawnTitle && drawnTitle.length > 5, "Phải rút ra tiêu đề nhiệm vụ");

  // Reload and confirm same mission persists
  await send("Page.reload");
  await new Promise((r) => setTimeout(r, 1200));
  const reloadedTitle = await evalJs("document.querySelector('h2')?.innerText?.trim()");
  assert.equal(reloadedTitle, drawnTitle, "Sau khi reload phải giữ nguyên đúng idea của ngày");

  // Reroll using weekly ticket -> verify new idea & ticket reaches 0 (button disabled)
  await clickButtonByText("Đổi nhiệm vụ khác");
  await new Promise((r) => setTimeout(r, 1300));
  const rerolledTitle = await evalJs("document.querySelector('h2')?.innerText?.trim()");
  assert.ok(rerolledTitle && rerolledTitle !== drawnTitle, "Vé đổi tuần phải đổi sang idea khác");
  const rerollDisabledAfter = await evalJs(`(() => {
    const btn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('Đổi nhiệm vụ khác'));
    return btn ? btn.disabled : null;
  })()`);
  assert.equal(rerollDisabledAfter, true, "Hết vé đổi thì nút Đổi nhiệm vụ khác phải bị khoá");

  // Verify complete button is disabled before ticking steps & writing evidence, and 50p preset exists
  const disabledBefore = await evalJs(`(() => {
    const btn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('Hoàn Thành Nhiệm Vụ'));
    return btn ? btn.disabled : null;
  })()`);
  assert.equal(disabledBefore, true, "Nút Hoàn Thành phải bị khoá khi chưa tick đủ bước & viết bằng chứng");
  const has50p = await evalJs(`Array.from(document.querySelectorAll('button')).some(b => b.innerText.trim() === '50p')`);
  assert.equal(has50p, true, "Focus Timer phải có preset 50p");

  await takeShot("02-quest-desktop.png");
  await setViewport(390, 844, true);
  const overflowMobileQuest = await evalJs("document.documentElement.scrollWidth > window.innerWidth");
  assert.equal(overflowMobileQuest, false, "Mobile quest card bị tràn ngang");
  await takeShot("02-quest-mobile.png");

  // 3. Tick all 3 steps + write evidence + complete
  await setViewport(1280, 850, false);
  for (let i = 0; i < 3; i++) {
    await evalJs(`(() => {
      const container = document.body;
      const stepBtns = Array.from(container.querySelectorAll('button')).filter(b => b.className.includes('rounded-2xl border p-3.5'));
      if (stepBtns[${i}]) stepBtns[${i}].click();
    })()`);
    await new Promise((r) => setTimeout(r, 350));
  }

  // Write evidence using React-compatible native setter
  await evalJs(`(() => {
    const ta = document.querySelector('textarea');
    const setter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, 'value').set;
    setter.call(ta, 'Đã thực hiện trọn vẹn 3 bước hôm nay!');
    ta.dispatchEvent(new Event('input', { bubbles: true }));
  })()`);
  await new Promise((r) => setTimeout(r, 250));

  const disabledAfterReady = await evalJs(`(() => {
    const btn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('Hoàn Thành Nhiệm Vụ'));
    return btn ? btn.disabled : null;
  })()`);
  assert.equal(disabledAfterReady, false, "Nút Hoàn Thành phải mở khoá sau khi tick 3/3 bước + viết bằng chứng");

  await clickButtonByText("Hoàn Thành Nhiệm Vụ");
  await new Promise((r) => setTimeout(r, 1200));

  // Close reward modal if visible
  await evalJs(`(() => {
    const closeBtn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('Tiếp tục hành trình'));
    if (closeBtn) closeBtn.click();
  })()`);
  await new Promise((r) => setTimeout(r, 350));

  const completedText = await evalJs("document.body.innerText");
  assert.ok(completedText.includes("Nhiệm vụ hôm nay đã hoàn thành!"), "Phải hiển thị trạng thái đã hoàn thành");
  assert.ok(completedText.includes("1 ngày"), "Streak phải tăng lên 1 ngày");

  // Verify double-complete API guard (no double XP)
  const doubleCompleteRes = await fetch(`${APP_URL}/api/daily/complete`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ evidence: "Spam hoàn thành lần 2" }),
  });
  assert.equal(doubleCompleteRes.ok, false, "Không được phép hoàn thành 2 lần để cộng XP kép");

  // 4. Check Dashboard RPG (Desktop & Mobile)
  await clickButtonByText("Hành trình RPG");
  await new Promise((r) => setTimeout(r, 600));
  const dashText = await evalJs("document.body.innerText");
  assert.ok(dashText.includes("Biểu Đồ 10 Chỉ Số Nhân Vật"), "Thiếu biểu đồ 10 chỉ số RPG");
  assert.ok(dashText.includes("Bản Đồ Nhiệt 12 Tuần"), "Thiếu bản đồ nhiệt heatmap");
  assert.ok(dashText.includes("7 Ngày Khởi Động"), "Thiếu thử thách chuỗi");
  assert.ok(dashText.includes("Copy thẻ thành tích hôm nay"), "Thiếu nút copy thẻ thành tích");

  await takeShot("03-dashboard-desktop.png");
  await setViewport(390, 844, true);
  const overflowMobileDash = await evalJs("document.documentElement.scrollWidth > window.innerWidth");
  assert.equal(overflowMobileDash, false, "Mobile dashboard bị tràn ngang");
  await takeShot("03-dashboard-mobile.png");

  // 5. Check Library 1000+ (Desktop & Mobile)
  await setViewport(1280, 850, false);
  await clickButtonByText("Thư viện 1.000+");
  await new Promise((r) => setTimeout(r, 600));
  const libText = await evalJs("document.body.innerText");
  assert.ok(libText.includes("Thư Viện 1.051 Ý Tưởng"), "Thiếu tổng 1.051 ý tưởng ở Thư viện");

  // Search filter test
  await evalJs(`(() => {
    const inp = document.querySelector('input[type="text"]');
    const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
    setter.call(inp, 'thiền');
    inp.dispatchEvent(new Event('input', { bubbles: true }));
  })()`);
  await new Promise((r) => setTimeout(r, 300));
  const filteredCountText = await evalJs("document.body.innerText");
  assert.ok(!filteredCountText.includes("Tìm thấy 1051 ý tưởng"), "Tìm kiếm từ khoá 'thiền' phải lọc lại danh sách");

  // Clear search for clean screenshot
  await evalJs(`(() => {
    const inp = document.querySelector('input[type="text"]');
    const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
    setter.call(inp, '');
    inp.dispatchEvent(new Event('input', { bubbles: true }));
  })()`);
  await new Promise((r) => setTimeout(r, 300));

  await takeShot("04-library-desktop.png");
  await setViewport(390, 844, true);
  const overflowMobileLib = await evalJs("document.documentElement.scrollWidth > window.innerWidth");
  assert.equal(overflowMobileLib, false, "Mobile library bị tràn ngang");
  await takeShot("04-library-mobile.png");

  // 6. Check Journal & History clickable detail modal
  await setViewport(1280, 850, false);
  await clickButtonByText("Nhật ký & Lịch sử");
  await new Promise((r) => setTimeout(r, 500));
  const journalText = await evalJs("document.body.innerText");
  assert.ok(journalText.includes("Lịch Nhật Ký"), "Thiếu lịch xem lại nhật ký");
  await evalJs(`(() => {
    const card = Array.from(document.querySelectorAll('button')).find(b => b.innerText && b.innerText.includes('Đã thực hiện trọn vẹn 3 bước hôm nay!'));
    if (card) card.click();
  })()`);
  await new Promise((r) => setTimeout(r, 350));
  const modalText = await evalJs("document.body.textContent");
  assert.ok(modalText.includes("Vì sao điều này tốt?"), "Bấm vào lịch sử ngày phải mở modal xem lại chi tiết idea");
  await evalJs(`(() => {
    const close = document.querySelector('button[aria-label="Đóng chi tiết"]');
    if (close) close.click();
  })()`);
  await new Promise((r) => setTimeout(r, 250));

  // 7. Check Free Random by Mood
  await setViewport(1280, 850, false);
  await clickButtonByText("Random Tự Do");
  await new Promise((r) => setTimeout(r, 400));
  await clickButtonByText("Đang mệt mỏi");
  await clickButtonByText("Quay Thử Thách Ngay");
  await new Promise((r) => setTimeout(r, 1000));
  const freeText = await evalJs("document.body.innerText");
  assert.ok(freeText.includes("XP Tự Do"), "Random tự do theo tâm trạng phải ra thử thách thật");

  // 8. Check Settings & Day Simulation (skip_day -> missed + redemption, next_sunday -> Boss 2x)
  await clickButtonByText("Cài đặt");
  await new Promise((r) => setTimeout(r, 400));
  await clickButtonByText("Giả lập bỏ lỡ 1 ngày");
  await new Promise((r) => setTimeout(r, 600));
  await clickButtonByText("Hôm nay");
  await new Promise((r) => setTimeout(r, 400));
  const redemptionText = await evalJs("document.body.innerText");
  const stateAfterSkip = await evalJs("fetch('/api/state').then(r => r.json())");
  assert.equal(
    stateAfterSkip.profile.redemptionPending,
    true,
    "Sau khi bỏ lỡ ngày phải bật cờ nhiệm vụ chuộc lỗi"
  );
  // Bỏ lỡ 1 ngày nhảy +2 ngày: nếu rơi đúng Chủ nhật thì banner Boss Chủ Nhật được ưu tiên hiển thị
  assert.ok(
    redemptionText.includes("Nhiệm Vụ Chuộc Lỗi") ||
      redemptionText.includes("Boss Chủ Nhật"),
    "Sau khi bỏ lỡ ngày phải hiển thị Nhiệm Vụ Chuộc Lỗi (hoặc Boss Chủ Nhật nếu rơi đúng Chủ nhật)"
  );

  await clickButtonByText("Cài đặt");
  await new Promise((r) => setTimeout(r, 400));
  await clickButtonByText("Nhảy tới Chủ Nhật");
  await new Promise((r) => setTimeout(r, 600));
  await clickButtonByText("Hôm nay");
  await new Promise((r) => setTimeout(r, 400));
  const bossText = await evalJs("document.body.innerText");
  assert.ok(bossText.includes("Boss Chủ Nhật"), "Chủ nhật phải hiển thị thử thách Boss 2x XP");

  assert.equal(consoleErrors.length, 0, "Có console error: " + consoleErrors.join("; "));
  assert.equal(pageErrors.length, 0, "Có page error: " + pageErrors.join("; "));

  console.log("✅ TẤT CẢ KIỂM TRA E2E TRÌNH DUYỆT & CHỤP ẢNH ĐỀU ĐẠT!");
} finally {
  if (preTestBackup) {
    await fetch(`${APP_URL}/api/dev/backup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(preTestBackup),
    }).catch(() => {});
  }
  ws.close();
  edgeProcess.kill();
}
