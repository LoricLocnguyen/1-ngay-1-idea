# 1 NGÀY 1 IDEA — Cuộc đời thú vị hơn mỗi ngày

Ứng dụng web tiếng Việt game hoá phát triển bản thân theo phong cách RPG (Next.js 15 + TypeScript + Tailwind CSS + Prisma/PostgreSQL). Mỗi ngày bạn rút **1 nhiệm vụ chính thức** từ kho **1.051 ý tưởng thực tế** thuộc 10 lĩnh vực, hoàn thành 3 bước hành động, ghi nhận bằng chứng/cảm xúc để tích luỹ XP, nâng cấp nhân vật, giữ chuỗi streak và mở khoá huy hiệu.

---

## 1. Chuẩn bị database Postgres

Ứng dụng dùng **PostgreSQL** (khuyến nghị Neon gói free, gắn qua Vercel Marketplace hoặc tạo project Neon riêng / dùng Neon dev branch). Có thể dùng Postgres local nếu thích.

Tạo file `.env` từ `.env.example` rồi điền 2 biến (không commit file `.env`):

| Biến | Dùng cho | Ghi chú |
| --- | --- | --- |
| `DATABASE_URL` | Runtime của app | Chuỗi **pooled** của Neon (host có `-pooler`) |
| `DIRECT_URL` | `prisma migrate` | Chuỗi **direct** (không có `-pooler`) |
| `AUTH_SECRET` | Auth.js ký cookie/phiên | Chuỗi ngẫu nhiên ≥ 32 ký tự (vd `openssl rand -base64 32`) |
| `AUTH_GOOGLE_ID` | Đăng nhập Google | Client ID loại Web application trên Google Cloud Console |
| `AUTH_GOOGLE_SECRET` | Đăng nhập Google | Client Secret tương ứng |
| `AUTH_URL` | (Tuỳ chọn) | Chỉ cần khi chạy sau proxy/domain cố định, vd `https://1-ngay-1-idea.vercel.app` |

Nếu dùng Postgres local thì `DATABASE_URL` và `DIRECT_URL` có thể trỏ cùng một chuỗi, ví dụ `postgresql://USER:PASSWORD@localhost:5432/ten_database?schema=public`.

Sau đó tạo bảng bằng migration đã commit trong `prisma/migrations`:

```powershell
npm install
npm run db:migrate
```

---

## 1b. Đăng nhập Google (Auth.js / NextAuth 5 + Prisma Adapter)

Ứng dụng dùng **Auth.js v5 (`next-auth@5`) + `@auth/prisma-adapter`** với phiên lưu trong Postgres (bảng `Session`). Mọi dữ liệu tiến độ (hồ sơ/XP/streak, nhiệm vụ ngày, lịch sử, nhật ký, cài đặt, huy hiệu, vé đổi, chuộc lỗi, yêu thích) đều gắn `userId` và mọi API đều lọc theo người dùng đang đăng nhập. API ghi dữ liệu trả **401** khi chưa đăng nhập; khách vẫn xem được thư viện 1.051 ý tưởng.

### Các bước tạo Google OAuth (chủ dự án tự làm trên Google Cloud Console)

1. Vào https://console.cloud.google.com → chọn hoặc tạo project.
2. **APIs & Services → OAuth consent screen**: chọn External, điền tên app, email hỗ trợ, email liên hệ; thêm tài khoản Google của bạn vào mục **Test users** (nếu app đang ở chế độ Testing).
3. **APIs & Services → Credentials → Create credentials → OAuth client ID**, loại **Web application**.
4. **Authorized JavaScript origins**:
   - `http://localhost:3030`
   - `https://1-ngay-1-idea.vercel.app`
5. **Authorized redirect URIs**:
   - `http://localhost:3030/api/auth/callback/google`
   - `https://1-ngay-1-idea.vercel.app/api/auth/callback/google`
6. Copy Client ID và Client Secret vào biến môi trường `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET` (file `.env` local và Vercel Production + Preview). Không commit giá trị thật.

> **Lưu ý Preview deployment:** mỗi bản Preview của Vercel có domain thay đổi (`*.vercel.app`), không nằm trong redirect URI đã khai báo, nên đăng nhập Google trên Preview có thể bị chặn redirect. Đó không phải lỗi của bản Production.

### Bảo toàn tiến độ cũ (hồ sơ dùng chung `default`)

Migration `20261218000000_auth_multi_user` giữ nguyên dữ liệu cũ với `userId = 'default'` và tạo một bản ghi `User` tạm `id = 'default'`. Khi một tài khoản Google đăng nhập lần đầu, `events.signIn` gọi `claimLegacyData(userId)` (`src/lib/authService.ts`): trong **một transaction có khoá dòng** (`SELECT ... FOR UPDATE`), toàn bộ hồ sơ, nhiệm vụ, lịch sử, nhật ký, cài đặt, huy hiệu, thống kê được chuyển sang `userId` của tài khoản đó và bản ghi `User` `default` bị xoá. Vì vậy cơ chế claim chỉ chạy **một lần**: người dùng thứ hai đăng nhập sau đó không còn gì để claim và bắt đầu từ 0.

**Cách kiểm chứng claim:** `npm test` có test tự tạo hồ sơ `default` (XP 275, streak 4, nhiệm vụ hôm nay đã hoàn thành, nhật ký, cài đặt riêng), cho tài khoản C claim → giữ nguyên XP/streak/lịch sử/nhiệm vụ; tài khoản D claim tiếp → thất bại và bắt đầu từ 0. Trên production: trước khi đăng nhập lần đầu, ghi lại XP/streak ở màn hình chính; sau khi bấm **Đăng nhập bằng Google** với tài khoản chủ dự án, kiểm tra lại XP/streak/lịch sử vẫn còn nguyên (không về 0).

---

## 2. Chạy Development

```powershell
npm run dev
```

Mở trình duyệt tại: **http://localhost:3030**

Lần chạy đầu trên database trống, app tự tạo hồ sơ mặc định (XP=0, Level=1, Streak=0, 1 vé đổi nhiệm vụ/tuần).

---

## 3. Chạy Production local (hoặc mở nhanh bằng `start.bat`)

```powershell
npm run build
npm start
```

`npm run build` chạy lần lượt: `prisma generate` → `prisma migrate deploy` → `next build`.

Hoặc **bấm đúp trực tiếp file `start.bat`** tại thư mục gốc dự án để tự động cài thư viện (nếu cần), build, rồi khởi động server trên cổng `3030` và mở `http://localhost:3030`. `start.bat` cần file `.env` có `DATABASE_URL` và `DIRECT_URL` hợp lệ (Postgres đang chạy được); không cần chỉnh gì thêm trong file này.

---

## 4. Các lệnh kiểm tra

- **Lint (ESLint 9 flat config):**
  ```powershell
  npm run lint
  ```
- **Kiểm tra kho 1.051 idea & logic hệ thống:**
  ```powershell
  npm test
  ```
  (Chạy riêng từng bộ: `npm run test:ideas` và `npm run test:logic`)

  `test:logic` có ghi vào database, nên **trỏ `DATABASE_URL`/`DIRECT_URL` vào database test riêng** (ví dụ một Neon branch `test` hoặc database Postgres local riêng), không trỏ vào database production. Bộ test tự chụp lại trạng thái trước khi chạy và khôi phục lại sau khi xong; không còn dùng file SQLite.
- **Build production (kèm migrate deploy):**
  ```powershell
  npm run build
  ```
- **Kiểm thử E2E trình duyệt Edge thật (Desktop & Mobile, khi server đang chạy cổng 3030 với database test):**
  ```powershell
  node tests/browser_verify.mjs
  ```
  Script dùng database test (đọc `DATABASE_URL` từ `.env`), tạo 2 tài khoản test + phiên trong DB rồi xoá sạch sau khi chạy. Script kiểm tra: khách xem thư viện + API trả 401, bấm RANDOM mời đăng nhập, đăng nhập bằng cookie phiên database thật, cách ly 2 tài khoản qua API, quy trình nhiệm vụ, và **không tràn ngang ở 360/390/430px** trên mọi tab/modal, vùng bấm ≥ 44×44px, chữ/ô nhập ≥ 16px. Ảnh nghiệm thu được lưu trong `docs/screenshots/`.

### Ảnh nghiệm thu (chạy thật với Postgres test)

| File | Nội dung |
| --- | --- |
| `docs/screenshots/mobile-390-main-logged-out.png` | Mobile 390px trang chính khi chưa đăng nhập |
| `docs/screenshots/mobile-390-quest-logged-in.png` | Mobile 390px đã đăng nhập + thẻ nhiệm vụ |
| `docs/screenshots/mobile-390-dashboard-heatmap.png` | Mobile 390px dashboard + bản đồ nhiệt 12 tuần |
| `docs/screenshots/mobile-390-library.png` | Mobile 390px thư viện 1.051 ý tưởng |
| `docs/screenshots/desktop-main-logged-out.png` | Desktop trang chính (khách) |
| `docs/screenshots/desktop-main-logged-in.png` | Desktop trang chính đã đăng nhập |
| `docs/screenshots/desktop-dashboard.png` | Desktop dashboard RPG |

---

## 5. Deploy lên Vercel

- Import repo GitHub, Framework Preset **Next.js**, Root Directory `./`, build command lấy từ `package.json` (`prisma generate && prisma migrate deploy && next build`).
- Thêm biến môi trường `DATABASE_URL`, `DIRECT_URL`, `AUTH_SECRET`, `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET` cho **Production** và **Preview** (khuyến nghị dùng database/branch Neon riêng cho Preview). Nếu gắn Neon qua Vercel Marketplace, kiểm tra lại tên biến Integration tạo ra và thêm `DIRECT_URL` trỏ tới chuỗi unpooled.
- Mỗi lần push lên nhánh `main`, Vercel tự deploy lại Production.
- Bản Production: https://1-ngay-1-idea.vercel.app
- Trên HTTPS, cookie phiên có tiền tố `__Secure-authjs.session-token`, cờ `HttpOnly` + `Secure` + `SameSite=Lax`; đăng xuất xoá phiên trong bảng `Session` và xoá cookie.

---

## 6. Sao lưu / Khôi phục tiến độ

- **Sao lưu qua giao diện web (khuyến nghị):** Vào tab **Cài đặt** → mục **Sao lưu & Khôi phục dữ liệu (JSON)** → bấm **Xuất JSON** để tải file backup toàn bộ XP, streak, lịch sử, nhật ký, yêu thích và cài đặt.
- **Khôi phục:** Dùng nút **Nhập JSON** trong tab **Cài đặt**. Dữ liệu nằm trong Postgres (Neon), nên backup JSON cũng là cách chuyển tiến độ giữa các database.
- **Reset tiến độ (nếu muốn làm lại từ 0):** Dùng nút **Đặt lại toàn bộ dữ liệu** (xác nhận 2 bước) trong tab **Cài đặt**.
- **Database SQLite cũ:** File `prisma/dev.db` chỉ còn là **bản sao lưu lịch sử** (giai đoạn trước khi chuyển sang Postgres), app không còn đọc file này nữa. File không nằm trong git; cứ giữ lại, đừng xoá.
