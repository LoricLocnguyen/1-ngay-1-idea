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

Nếu dùng Postgres local thì cả 2 biến có thể trỏ cùng một chuỗi, ví dụ `postgresql://USER:PASSWORD@localhost:5432/ten_database?schema=public`.

Sau đó tạo bảng bằng migration đã commit trong `prisma/migrations`:

```powershell
npm install
npm run db:migrate
```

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
  (Script cũng tự khôi phục dữ liệu trước khi test.)

---

## 5. Deploy lên Vercel

- Import repo GitHub, Framework Preset **Next.js**, Root Directory `./`, build command lấy từ `package.json` (`prisma generate && prisma migrate deploy && next build`).
- Thêm biến môi trường `DATABASE_URL` và `DIRECT_URL` cho **Production** và **Preview** (khuyến nghị dùng database/branch Neon riêng cho Preview). Nếu gắn Neon qua Vercel Marketplace, kiểm tra lại tên biến Integration tạo ra và thêm `DIRECT_URL` trỏ tới chuỗi unpooled.
- Mỗi lần push lên nhánh `main`, Vercel tự deploy lại Production.
- Bản Production: https://1-ngay-1-idea.vercel.app

---

## 6. Sao lưu / Khôi phục tiến độ

- **Sao lưu qua giao diện web (khuyến nghị):** Vào tab **Cài đặt** → mục **Sao lưu & Khôi phục dữ liệu (JSON)** → bấm **Xuất JSON** để tải file backup toàn bộ XP, streak, lịch sử, nhật ký, yêu thích và cài đặt.
- **Khôi phục:** Dùng nút **Nhập JSON** trong tab **Cài đặt**. Dữ liệu nằm trong Postgres (Neon), nên backup JSON cũng là cách chuyển tiến độ giữa các database.
- **Reset tiến độ (nếu muốn làm lại từ 0):** Dùng nút **Đặt lại toàn bộ dữ liệu** (xác nhận 2 bước) trong tab **Cài đặt**.
- **Database SQLite cũ:** File `prisma/dev.db` chỉ còn là **bản sao lưu lịch sử** (giai đoạn trước khi chuyển sang Postgres), app không còn đọc file này nữa. File không nằm trong git; cứ giữ lại, đừng xoá.
