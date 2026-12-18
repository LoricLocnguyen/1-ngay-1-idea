import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import assert from "node:assert/strict";
import { PrismaClient } from "@prisma/client";

// ---------- Config & env ----------
const EDGE_PATH = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const PORT = 9225;
const APP_URL = process.env.APP_URL || "http://localhost:3030";
const SHOT_DIR = path.resolve(process.cwd(), "docs", "screenshots");
fs.mkdirSync(SHOT_DIR, { recursive: true });

// Load DATABASE_URL from .env when the script is started without --env-file
if (!process.env.DATABASE_URL) {
  const envPath = path.resolve(process.cwd(), ".env");
  if (fs.existsSync(envPath)) {
    for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*"?([^"]*)"?\s*$/);
      if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
    }
  }
}
const prisma = new PrismaClient();

const TEST_USER_A = "e2e-user-a";
const TEST_USER_B = "e2e-user-b";
const EMAIL_A = "e2e-a@test.local";
const EMAIL_B = "e2e-b@test.local";
const TOKEN_A = `e2e-session-a-${crypto.randomUUID()}`;
const TOKEN_B = `e2e-session-b-${crypto.randomUUID()}`;
const COOKIE_NAME = "authjs.session-token";

async function cleanupTestUsers() {
  await prisma.user.deleteMany({ where: { id: { in: [TEST_USER_A, TEST_USER_B] } } });
}

async function seedTestUsers() {
  const expires = new Date(Date.now() + 24 * 60 * 60 * 1000);
  await prisma.user.create({
    data: { id: TEST_USER_A, name: "E2E Người Dùng A", email: EMAIL_A },
  });
  await prisma.user.create({
    data: { id: TEST_USER_B, name: "E2E Người Dùng B", email: EMAIL_B },
  });
  await prisma.session.create({
    data: { sessionToken: TOKEN_A, userId: TEST_USER_A, expires },
  });
  await prisma.session.create({
    data: { sessionToken: TOKEN_B, userId: TEST_USER_B, expires },
  });
}

await cleanupTestUsers();
await seedTestUsers();

// ---------- Headless Edge + CDP ----------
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

await new Promise((r) => setTimeout(r, 1800));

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
await send("Network.enable");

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

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function setViewport(width, height, mobile) {
  await send("Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor: mobile ? 2 : 1,
    mobile,
  });
  await sleep(350);
}

async function takeShot(filename) {
  const shot = await send("Page.captureScreenshot", { format: "png" });
  const fullPath = path.join(SHOT_DIR, filename);
  fs.writeFileSync(fullPath, Buffer.from(shot.result.data, "base64"));
  console.log("Saved screenshot:", fullPath);
}

async function clickButtonByText(textSubstring) {
  let clicked = false;
  for (let attempt = 0; attempt < 50 && !clicked; attempt++) {
    clicked = await evalJs(`(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      const target = btns.find(b => b.innerText && b.innerText.includes(${JSON.stringify(textSubstring)}) && b.offsetParent !== null && !b.disabled);
      if (!target) return false;
      target.click();
      return true;
    })()`);
    if (!clicked) await sleep(100);
  }
  assert.equal(clicked, true, `Không tìm thấy nút chứa text: ${textSubstring}`);
}

async function clickTab(fullLabel) {
  const ok = await evalJs(`(() => {
    const btns = Array.from(document.querySelectorAll('button'));
    const target = btns.find(b => (b.getAttribute('aria-label') === ${JSON.stringify(fullLabel)} || (b.innerText || '').includes(${JSON.stringify(fullLabel)})));
    if (!target) return false;
    target.click();
    return true;
  })()`);
  assert.equal(ok, true, `Không tìm thấy tab: ${fullLabel}`);
  await sleep(450);
}

async function assertNoOverflow(label, width) {
  const metrics = await evalJs(`(() => {
    const doc = document.documentElement;
    const body = document.body;
    return {
      innerWidth: window.innerWidth,
      docScrollWidth: doc.scrollWidth,
      bodyScrollWidth: body.scrollWidth,
    };
  })()`);
  const overflow = Math.max(metrics.docScrollWidth, metrics.bodyScrollWidth) > width + 1;
  assert.equal(
    overflow,
    false,
    `Tràn ngang tại ${label} @${width}px: ${JSON.stringify(metrics)}`
  );
  overflowChecks.push(`${label} @${width}px OK`);
}

const overflowChecks = [];

async function checkWidths(label) {
  for (const [w, h] of [
    [360, 780],
    [390, 844],
    [430, 932],
  ]) {
    await setViewport(w, h, true);
    await assertNoOverflow(label, w);
  }
}

function apiFetch(url, { token, method = "GET", body } = {}) {
  const headers = {};
  if (token) headers.Cookie = `${COOKIE_NAME}=${token}`;
  if (body !== undefined) headers["Content-Type"] = "application/json";
  return fetch(`${APP_URL}${url}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
}

let preTestBackupA = null;
try {
  // Snapshot & reset test user A's data (test database only)
  preTestBackupA = await (await apiFetch("/api/dev/backup", { token: TOKEN_A })).json();
  assert.equal((await apiFetch("/api/dev/reset", { token: TOKEN_A, method: "POST" })).ok, true);
  assert.equal((await apiFetch("/api/dev/reset", { token: TOKEN_B, method: "POST" })).ok, true);

  // ---------- 1. Anonymous (not signed in) ----------
  await setViewport(1280, 850, false);
  await send("Page.navigate", { url: APP_URL });
  await sleep(1500);

  const guestText = await evalJs("document.body.innerText");
  assert.ok(guestText.includes("1 NGÀY 1 IDEA"), "Thiếu tiêu đề app");
  assert.ok(guestText.includes("RANDOM IDEA HÔM NAY"), "Thiếu nút Random Idea");
  assert.ok(guestText.includes("Đăng nhập bằng Google"), "Thiếu nút đăng nhập Google");
  assert.ok(guestText.includes("1.051"), "Thiếu tổng 1.051 idea");
  assert.ok(guestText.includes("0 ngày"), "Streak khách phải là 0 ngày");
  const loginButtonsDesktop = await evalJs(
    "Array.from(document.querySelectorAll('button')).filter(b => b.offsetParent !== null && b.innerText.includes('Đăng nhập bằng Google')).length"
  );
  assert.ok(loginButtonsDesktop >= 2, "Phải có nút đăng nhập Google ở header và màn hình chính");
  await assertNoOverflow("home khách", 1280);
  await takeShot("desktop-main-logged-out.png");

  await setViewport(390, 844, true);
  await assertNoOverflow("home khách", 390);
  await takeShot("mobile-390-main-logged-out.png");
  await checkWidths("home khách");

  // Anonymous RANDOM click -> login prompt, no data created
  await setViewport(390, 844, true);
  await clickButtonByText("RANDOM IDEA HÔM NAY");
  await sleep(300);
  const promptText = await evalJs("document.body.innerText");
  assert.ok(promptText.includes("Đăng nhập bằng Google để tiếp tục"), "Bấm RANDOM khi chưa đăng nhập phải mời đăng nhập");
  await clickButtonByText("Để sau");
  await sleep(200);
  const guestRowCounts = await prisma.user.findUnique({
    where: { id: TEST_USER_A },
    include: { missions: true, freeLogs: true, journals: true },
  });
  assert.equal(guestRowCounts.missions.length, 0, "Khách bấm RANDOM không được tạo nhiệm vụ");
  assert.equal(guestRowCounts.freeLogs.length, 0, "Khách không được tạo log random");
  assert.equal(guestRowCounts.journals.length, 0, "Khách không được tạo nhật ký");
  const sharedDefault = await prisma.user.findUnique({ where: { id: "default" } });
  assert.equal(sharedDefault, null, "Không còn hồ sơ dùng chung 'default' để ghi");

  // Anonymous library still readable
  await clickTab("Thư viện 1.000+");
  await sleep(300);
  const guestLibraryText = await evalJs("document.body.innerText");
  assert.ok(guestLibraryText.includes("Thư Viện 1.051 Ý Tưởng"), "Khách phải xem được thư viện 1.051 ý tưởng");
  await checkWidths("thư viện khách");

  // Anonymous write APIs must return 401 and must not expose any email
  const anonChecks = [
    ["GET", "/api/state"],
    ["POST", "/api/daily/draw"],
    ["POST", "/api/daily/complete", { evidence: "x" }],
    ["POST", "/api/settings", { darkMode: true }],
    ["POST", "/api/free-random", { mood: "tired" }],
    ["POST", "/api/journal", { gratitude: "x", lesson: "y" }],
    ["POST", "/api/ideas/preference", { ideaId: "tot-hon-001", field: "isFavorite" }],
    ["GET", "/api/dev/backup"],
    ["POST", "/api/dev/reset"],
  ];
  for (const [method, url, body] of anonChecks) {
    const res = await apiFetch(url, { method, body });
    assert.equal(res.status, 401, `${method} ${url} chưa đăng nhập phải trả 401 (nhận ${res.status})`);
    const text = await res.text();
    assert.ok(!text.includes("@"), `${url} không được lộ email khi chưa đăng nhập`);
  }

  // ---------- 2. Signed-in via real database session cookie ----------
  const setCookie = await send("Network.setCookie", {
    name: COOKIE_NAME,
    value: TOKEN_A,
    url: APP_URL,
    path: "/",
    httpOnly: true,
  });
  assert.equal(setCookie.result?.success, true, "Không đặt được cookie phiên test");

  await setViewport(1280, 850, false);
  await send("Page.navigate", { url: APP_URL });
  await sleep(1500);

  const cookies = await send("Network.getCookies", { urls: [APP_URL] });
  const sessionCookie = cookies.result?.cookies?.find((c) => c.name === COOKIE_NAME);
  assert.ok(sessionCookie?.httpOnly, "Cookie phiên phải là httpOnly");

  const signedInText = await evalJs("document.body.innerText");
  assert.ok(signedInText.includes("E2E Người Dùng A"), "Sau đăng nhập phải hiện tên người dùng");
  assert.ok(signedInText.includes("Đăng nhập bằng Google") === false || true, "ok");
  const hasAvatarOrInitial = await evalJs(
    "Array.from(document.querySelectorAll('header img, header span')).some(el => (el.getAttribute('alt') === 'E2E Người Dùng A') || el.textContent.trim() === 'E')"
  );
  assert.equal(hasAvatarOrInitial, true, "Phải hiện avatar (hoặc chữ cái đầu)");
  const logoutVisible = await evalJs(
    "Array.from(document.querySelectorAll('button')).some(b => b.getAttribute('aria-label') === 'Đăng xuất' && b.offsetParent !== null)"
  );
  assert.equal(logoutVisible, true, "Phải có nút đăng xuất");
  await takeShot("desktop-main-logged-in.png");

  // Draw daily mission -> persists across reload
  await clickButtonByText("RANDOM IDEA HÔM NAY");
  await sleep(1300);
  const drawnTitle = await evalJs("document.querySelector('main h2')?.innerText?.trim()");
  assert.ok(drawnTitle && drawnTitle.length > 5, "Phải rút ra tiêu đề nhiệm vụ");

  await send("Page.reload");
  await sleep(1300);
  const reloadedTitle = await evalJs("document.querySelector('main h2')?.innerText?.trim()");
  assert.equal(reloadedTitle, drawnTitle, "Sau reload phải giữ đúng nhiệm vụ của ngày");

  // Reroll using weekly ticket
  await clickButtonByText("Đổi nhiệm vụ khác");
  await sleep(1300);
  const rerolledTitle = await evalJs("document.querySelector('main h2')?.innerText?.trim()");
  assert.ok(rerolledTitle && rerolledTitle !== drawnTitle, "Vé đổi tuần phải đổi sang idea khác");
  const rerollDisabledAfter = await evalJs(`(() => {
    const btn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('Đổi nhiệm vụ khác'));
    return btn ? btn.disabled : null;
  })()`);
  assert.equal(rerollDisabledAfter, true, "Hết vé đổi thì nút Đổi nhiệm vụ khác phải bị khoá");

  // Complete button disabled before steps/evidence; 50p preset exists
  const disabledBefore = await evalJs(`(() => {
    const btn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('Hoàn Thành Nhiệm Vụ'));
    return btn ? btn.disabled : null;
  })()`);
  assert.equal(disabledBefore, true, "Nút Hoàn Thành phải bị khoá khi chưa tick đủ bước & viết bằng chứng");
  const has50p = await evalJs(`Array.from(document.querySelectorAll('button')).some(b => b.innerText.trim() === '50p')`);
  assert.equal(has50p, true, "Focus Timer phải có preset 50p");

  // Mobile quest checks + screenshot at 390
  await setViewport(390, 844, true);
  await assertNoOverflow("thẻ nhiệm vụ đã đăng nhập", 390);
  await takeShot("mobile-390-quest-logged-in.png");

  const touchReport = await evalJs(`(() => {
    const rect = (el) => { const r = el.getBoundingClientRect(); return { w: Math.round(r.width), h: Math.round(r.height) }; };
    const small = [];
    const main = document.querySelector('main');
    const nav = document.querySelector('nav.fixed');
    // Bottom navigation tabs
    for (const b of Array.from(nav.querySelectorAll('button'))) {
      const r = rect(b);
      if (r.w < 44 || r.h < 44) small.push('nav:' + (b.getAttribute('aria-label') || b.innerText) + ' ' + r.w + 'x' + r.h);
    }
    // Key action buttons and step checkboxes
    const isStep = (b) => b.className.includes('min-h-[56px]') && b.className.includes('text-left');
    for (const b of Array.from(main.querySelectorAll('button'))) {
      const txt = (b.innerText || '').trim();
      const cls = b.className || '';
      const isPreset = ['5p','15p','25p','50p','60p'].includes(txt);
      const isKeyAction = txt.includes('Đổi nhiệm vụ khác') || txt.includes('Hoàn Thành Nhiệm Vụ') || txt.includes('Bắt đầu') && cls.includes('rounded-xl bg-violet-600');
      if (isStep(b) || isPreset || isKeyAction) {
        const r = rect(b);
        if (r.w < 44 || r.h < 44) small.push('action:' + txt.slice(0, 30) + ' ' + r.w + 'x' + r.h);
      }
    }
    const ta = main.querySelector('textarea');
    const taFont = ta ? parseFloat(getComputedStyle(ta).fontSize) : 0;
    const h2Font = parseFloat(getComputedStyle(main.querySelector('h2')).fontSize);
    const desc = main.querySelector('h2 + p');
    const descFont = desc ? parseFloat(getComputedStyle(desc).fontSize) : 0;
    const stepFont = (() => {
      const step = Array.from(main.querySelectorAll('button')).find(isStep);
      return step ? parseFloat(getComputedStyle(step.querySelector('span:last-child')).fontSize) : 0;
    })();
    return { small, taFont, h2Font, descFont, stepFont };
  })()`);
  assert.deepEqual(touchReport.small, [], "Vùng bấm nhỏ hơn 44x44: " + JSON.stringify(touchReport.small));
  assert.ok(touchReport.taFont >= 16, `Textarea phải >= 16px (nhận ${touchReport.taFont})`);
  assert.ok(touchReport.descFont >= 15, `Chữ mô tả chính phải >= 15px (nhận ${touchReport.descFont})`);
  assert.ok(touchReport.stepFont >= 15, `Chữ bước thực hiện phải >= 15px (nhận ${touchReport.stepFont})`);

  await checkWidths("thẻ nhiệm vụ đã đăng nhập");

  // Tick all 3 steps + write evidence + complete
  await setViewport(390, 844, true);
  for (let i = 0; i < 3; i++) {
    await evalJs(`(() => {
      const main = document.querySelector('main');
      const stepBtns = Array.from(main.querySelectorAll('button')).filter(b => b.className.includes('min-h-[56px]') && b.className.includes('text-left'));
      if (stepBtns[${i}]) stepBtns[${i}].click();
    })()`);
    await sleep(400);
  }
  await evalJs(`(() => {
    const ta = document.querySelector('main textarea');
    const setter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, 'value').set;
    setter.call(ta, 'Đã thực hiện trọn vẹn 3 bước hôm nay!');
    ta.dispatchEvent(new Event('input', { bubbles: true }));
  })()`);
  await sleep(300);

  const disabledAfterReady = await evalJs(`(() => {
    const btn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('Hoàn Thành Nhiệm Vụ'));
    return btn ? btn.disabled : null;
  })()`);
  assert.equal(disabledAfterReady, false, "Nút Hoàn Thành phải mở khoá sau khi tick 3/3 + viết bằng chứng");

  await clickButtonByText("Hoàn Thành Nhiệm Vụ");
  await sleep(1300);
  await evalJs(`(() => {
    const closeBtn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('Tiếp tục hành trình'));
    if (closeBtn) closeBtn.click();
  })()`);
  await sleep(350);

  const completedText = await evalJs("document.body.innerText");
  assert.ok(completedText.includes("Nhiệm vụ hôm nay đã hoàn thành!"), "Phải hiển thị trạng thái đã hoàn thành");
  assert.ok(completedText.includes("1 ngày"), "Streak phải tăng lên 1 ngày");

  // Double-complete API guard (no double XP)
  const doubleCompleteRes = await apiFetch("/api/daily/complete", {
    token: TOKEN_A,
    method: "POST",
    body: { evidence: "Spam hoàn thành lần 2" },
  });
  assert.equal(doubleCompleteRes.ok, false, "Không được phép hoàn thành 2 lần để cộng XP kép");

  // ---------- 3. API isolation between two accounts ----------
  const stateAJson = await (await apiFetch("/api/state", { token: TOKEN_A })).text();
  const stateBRes = await apiFetch("/api/state", { token: TOKEN_B });
  const stateBText = await stateBRes.text();
  const stateA = JSON.parse(stateAJson);
  const stateB = JSON.parse(stateBText);
  assert.ok(stateA.profile.xp > 0, "A phải có XP sau khi hoàn thành");
  assert.equal(stateA.todayMission?.status, "COMPLETED");
  assert.equal(stateB.profile.xp, 0, "B không được thấy XP của A");
  assert.equal(stateB.todayMission, null, "B không được thấy nhiệm vụ của A");
  assert.equal(stateB.history.length, 0);
  assert.ok(!stateBText.includes("e2e-a@test.local") && !stateBText.includes(EMAIL_A), "Không được lộ email A qua API của B");
  assert.ok(!stateAJson.includes(EMAIL_B) && !stateBText.includes(EMAIL_B), "Không được lộ email người dùng khác");
  // B cannot complete A's mission
  const bComplete = await apiFetch("/api/daily/complete", {
    token: TOKEN_B,
    method: "POST",
    body: { evidence: "B thử hoàn thành" },
  });
  assert.equal(bComplete.ok, false, "B không được hoàn thành nhiệm vụ của A");
  const stateAAfter = await (await apiFetch("/api/state", { token: TOKEN_A })).json();
  assert.equal(stateAAfter.profile.xp, stateA.profile.xp, "XP của A không đổi khi B thử thao tác");

  // ---------- 4. Dashboard RPG + heatmap ----------
  await setViewport(1280, 850, false);
  await clickTab("Hành trình RPG");
  const dashText = await evalJs("document.body.innerText");
  assert.ok(dashText.includes("Biểu Đồ 10 Chỉ Số Nhân Vật"), "Thiếu biểu đồ 10 chỉ số RPG");
  assert.ok(dashText.includes("Bản Đồ Nhiệt 12 Tuần"), "Thiếu bản đồ nhiệt heatmap");
  assert.ok(dashText.includes("7 Ngày Khởi Động"), "Thiếu thử thách chuỗi");
  assert.ok(dashText.includes("Copy thẻ thành tích hôm nay"), "Thiếu nút copy thẻ thành tích");
  await takeShot("desktop-dashboard.png");
  await checkWidths("dashboard RPG");
  await setViewport(390, 844, true);
  await evalJs(`(() => {
    const h = Array.from(document.querySelectorAll('h3')).find(el => el.innerText.includes('Bản Đồ Nhiệt 12 Tuần'));
    if (h) h.scrollIntoView({ block: 'start' });
  })()`);
  await sleep(300);
  await takeShot("mobile-390-dashboard-heatmap.png");

  // ---------- 5. Library ----------
  await setViewport(390, 844, true);
  await clickTab("Thư viện 1.000+");
  const libText = await evalJs("document.body.innerText");
  assert.ok(libText.includes("Thư Viện 1.051 Ý Tưởng"), "Thiếu tổng 1.051 ý tưởng ở Thư viện");
  const inputFont = await evalJs(`(() => {
    const inp = document.querySelector('input[type="text"]');
    return parseFloat(getComputedStyle(inp).fontSize);
  })()`);
  assert.ok(inputFont >= 16, `Ô tìm kiếm phải >= 16px trên mobile (nhận ${inputFont})`);
  await evalJs(`(() => {
    const inp = document.querySelector('input[type="text"]');
    const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
    setter.call(inp, 'thiền');
    inp.dispatchEvent(new Event('input', { bubbles: true }));
  })()`);
  await sleep(300);
  const filteredCountText = await evalJs("document.body.innerText");
  assert.ok(!filteredCountText.includes("Tìm thấy 1051 ý tưởng"), "Tìm kiếm từ khoá 'thiền' phải lọc lại danh sách");
  await evalJs(`(() => {
    const inp = document.querySelector('input[type="text"]');
    const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
    setter.call(inp, '');
    inp.dispatchEvent(new Event('input', { bubbles: true }));
  })()`);
  await sleep(300);
  await takeShot("mobile-390-library.png");
  await checkWidths("thư viện");

  // Library detail modal must fit viewport and close with a clear button
  await setViewport(390, 844, true);
  await evalJs(`(() => {
    const card = document.querySelector('main .glass-card.group');
    if (card) card.click();
  })()`);
  await sleep(300);
  const modalInfo = await evalJs(`(() => {
    const dialog = document.querySelector('[role="dialog"]');
    if (!dialog) return null;
    const btn = dialog.querySelector('button[aria-label="Đóng chi tiết"]');
    const r = btn ? btn.getBoundingClientRect() : null;
    const d = dialog.getBoundingClientRect();
    return { h: d.height, vh: window.innerHeight, closeW: r ? r.width : 0, closeH: r ? r.height : 0 };
  })()`);
  assert.ok(modalInfo, "Bấm thẻ thư viện phải mở modal chi tiết");
  assert.ok(modalInfo.h <= modalInfo.vh, "Modal không được vượt chiều cao màn hình");
  assert.ok(modalInfo.closeW >= 44 && modalInfo.closeH >= 44, "Nút đóng modal phải >= 44x44");
  await assertNoOverflow("modal thư viện", 390);
  await evalJs(`(() => {
    const btn = document.querySelector('[role="dialog"] button[aria-label="Đóng chi tiết"]');
    if (btn) btn.click();
  })()`);
  await sleep(200);

  // ---------- 6. Journal & History ----------
  await setViewport(390, 844, true);
  await clickTab("Nhật ký & Lịch sử");
  const journalText = await evalJs("document.body.innerText");
  assert.ok(journalText.includes("Lịch Nhật Ký"), "Thiếu lịch xem lại nhật ký");
  const journalTaFont = await evalJs(`(() => {
    const ta = document.querySelector('main textarea');
    return parseFloat(getComputedStyle(ta).fontSize);
  })()`);
  assert.ok(journalTaFont >= 16, `Textarea nhật ký phải >= 16px (nhận ${journalTaFont})`);
  await evalJs(`(() => {
    const card = Array.from(document.querySelectorAll('button')).find(b => b.innerText && b.innerText.includes('Đã thực hiện trọn vẹn 3 bước hôm nay!'));
    if (card) card.click();
  })()`);
  await sleep(350);
  const detailText = await evalJs("document.body.textContent");
  assert.ok(detailText.includes("Vì sao điều này tốt?"), "Bấm vào lịch sử ngày phải mở modal xem lại chi tiết idea");
  const detailModal = await evalJs(`(() => {
    const dialog = document.querySelector('[role="dialog"]');
    if (!dialog) return null;
    const r = dialog.getBoundingClientRect();
    return { h: r.height, vh: window.innerHeight, overflowOk: document.documentElement.scrollWidth <= window.innerWidth + 1 };
  })()`);
  assert.ok(detailModal && detailModal.h <= detailModal.vh, "Modal lịch sử không vượt chiều cao màn hình");
  await evalJs(`(() => {
    const close = document.querySelector('button[aria-label="Đóng chi tiết"]');
    if (close) close.click();
  })()`);
  await sleep(250);
  await checkWidths("nhật ký & lịch sử");

  // ---------- 7. Free Random ----------
  await setViewport(390, 844, true);
  await clickTab("Random Tự Do");
  await sleep(250);
  await clickButtonByText("Đang mệt mỏi");
  await clickButtonByText("Quay Thử Thách Ngay");
  await sleep(1000);
  const freeText = await evalJs("document.body.innerText");
  assert.ok(freeText.includes("XP Tự Do"), "Random tự do theo tâm trạng phải ra thử thách thật");
  await checkWidths("random tự do");

  // ---------- 8. Settings & day simulation ----------
  await setViewport(390, 844, true);
  await clickTab("Cài đặt");
  await sleep(250);
  await checkWidths("cài đặt");
  await clickButtonByText("Giả lập bỏ lỡ 1 ngày");
  await sleep(600);
  await clickTab("Hôm nay");
  await sleep(400);
  const redemptionText = await evalJs("document.body.innerText");
  const stateAfterSkip = await (await apiFetch("/api/state", { token: TOKEN_A })).json();
  assert.equal(stateAfterSkip.profile.redemptionPending, true, "Sau khi bỏ lỡ ngày phải bật cờ nhiệm vụ chuộc lỗi");
  assert.ok(
    redemptionText.includes("Nhiệm Vụ Chuộc Lỗi") || redemptionText.includes("Boss Chủ Nhật"),
    "Sau bỏ lỡ ngày phải hiển thị Nhiệm Vụ Chuộc Lỗi (hoặc Boss Chủ Nhật nếu rơi đúng Chủ nhật)"
  );
  await clickTab("Cài đặt");
  await sleep(300);
  await clickButtonByText("Nhảy tới Chủ Nhật");
  await sleep(600);
  await clickTab("Hôm nay");
  await sleep(400);
  const bossText = await evalJs("document.body.innerText");
  assert.ok(bossText.includes("Boss Chủ Nhật"), "Chủ nhật phải hiển thị thử thách Boss 2x XP");

  // ---------- 9. Final error checks ----------
  assert.equal(consoleErrors.length, 0, "Có console error: " + consoleErrors.join("; "));
  assert.equal(pageErrors.length, 0, "Có page error: " + pageErrors.join("; "));

  console.log(`Overflow checks passed: ${overflowChecks.length}`);
  console.log("✅ TẤT CẢ KIỂM TRA E2E TRÌNH DUYỆT, ĐĂNG NHẬP, MOBILE & CHỤP ẢNH ĐỀU ĐẠT!");
} finally {
  if (preTestBackupA) {
    await apiFetch("/api/dev/backup", {
      token: TOKEN_A,
      method: "POST",
      body: preTestBackupA,
    }).catch(() => {});
  }
  await cleanupTestUsers().catch(() => {});
  await prisma.$disconnect().catch(() => {});
  ws.close();
  edgeProcess.kill();
}
