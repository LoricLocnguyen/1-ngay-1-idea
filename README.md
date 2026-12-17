# 1 NGÀY 1 IDEA — Cuộc đời thú vị hơn mỗi ngày

Ứng dụng web tiếng Việt game hoá phát triển bản thân theo phong cách RPG (Next.js 15 + TypeScript + Tailwind CSS + Prisma/SQLite). Mỗi ngày bạn rút **1 nhiệm vụ chính thức** từ kho **1.051 ý tưởng thực tế** thuộc 10 lĩnh vực, hoàn thành 3 bước hành động, ghi nhận bằng chứng/cảm xúc để tích luỹ XP, nâng cấp nhân vật, giữ chuỗi streak và mở khoá huy hiệu.

---

## 1. Cách chạy lần đầu (Development)

```powershell
npm install
npm run db:push
npm run dev
```

Mở trình duyệt tại: **http://localhost:3030**

> Lưu ý: Tạo file `.env` từ `.env.example` nếu máy mới chưa có (`DATABASE_URL="file:./dev.db"`).

---

## 2. Cách chạy Production (hoặc mở nhanh bằng `start.bat`)

```powershell
npm run build
npm start
```

Hoặc **bấm đúp trực tiếp file `start.bat`** tại thư mục gốc dự án để tự động khởi động server trên cổng `3030` và mở trình duyệt tới `http://localhost:3030`.

---

## 3. Các lệnh kiểm tra

- **Lint (ESLint 9 flat config):**
  ```powershell
  npm run lint
  ```
- **Kiểm tra kho 1.051 idea & logic hệ thống:**
  ```powershell
  npm test
  ```
  (Chạy riêng từng bộ: `npm run test:ideas` và `npm run test:logic`)
- **Build production:**
  ```powershell
  npm run build
  ```
- **Kiểm thử E2E trình duyệt Edge thật (Desktop & Mobile, khi server đang chạy cổng 3030):**
  ```powershell
  node tests/browser_verify.mjs
  ```

---

## 4. Database & Sao lưu / Khôi phục tiến độ

- **Vị trí file database SQLite:** `prisma/dev.db`
- **Sao lưu qua giao diện web:** Vào tab **Cài đặt** → mục **Sao lưu & Khôi phục dữ liệu (JSON)** → bấm **Xuất JSON** để tải file backup toàn bộ XP, streak, lịch sử, nhật ký, yêu thích và cài đặt.
- **Khôi phục:** Dùng nút **Nhập JSON** trong tab **Cài đặt** (hoặc sao chép lại file `prisma/dev.db` khi server đã tắt).
- **Reset tiến độ (nếu muốn làm lại từ 0):** Dùng nút **Đặt lại toàn bộ dữ liệu** (xác nhận 2 bước) trong tab **Cài đặt**.
