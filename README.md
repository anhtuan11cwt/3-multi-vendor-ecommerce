# 🌿 LiLi — Nền tảng Thương mại điện tử Đa nhà cung cấp (Multi-Vendor E-commerce)

![Next.js](https://img.shields.io/badge/Next.js-16.3.4-black?logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-19.2.8-61DAFB?logo=react&logoColor=black)
![Prisma](https://img.shields.io/badge/Prisma-5.22-2D3748?logo=prisma&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.x-38B2AC?logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

> **LiLi** là nền tảng thương mại điện tử đa nhà cung cấp (multi-vendor marketplace) dành cho nông dân Việt Nam — kết nối người trồng trọt với người tiêu dùng qua các "Chợ" (Market) theo vùng, danh mục và thương hiệu. Dự án được xây dựng bằng **Next.js (App Router)**, **Prisma + MongoDB**, hỗ trợ thanh toán online qua **Stripe Checkout** và thanh toán khi nhận hàng (COD).

---

## 📑 Mục lục

1. [Giới thiệu](#-giới-thiệu)
2. [Tính năng chính](#-tính-năng-chính)
3. [Công nghệ sử dụng](#-công-nghệ-sử-dụng)
4. [Cấu trúc dự án](#-cấu-trúc-dự-án)
5. [Hướng dẫn cài đặt](#-hướng-dẫn-cài-đặt)
6. [Biến môi trường (Environment Variables)](#-biến-môi-trường-environment-variables)
7. [Cách sử dụng & Lệnh phổ biến](#-cách-sử-dụng--lệnh-phổ-biến)
8. [Dữ liệu demo & Tài khoản demo](#-dữ-liệu-demo--tài-khoản-demo)
9. [Kiến trúc & Cơ chế hoạt động](#-kiến-trúc--cơ-chế-hoạt-động)
10. [Kiểm thử (Tests)](#-kiểm-thử-tests)
11. [Giải quyết sự cố (Troubleshooting / FAQ)](#-giải-quyết-sự-cố-troubleshooting--faq)
12. [Đóng góp (Contributing)](#-đóng-góp-contributing)
13. [Tác giả & Lời cảm ơn](#-tác-giả--lời-cảm-ơn)
14. [Lịch sử thay đổi & Lỗi đã biết](#-lịch-sử-thay-đổi--lỗi-đã-biết)
15. [Liên hệ](#-liên-hệ)
16. [Giấy phép](#-giấy-phép)

---

## 🌍 Giới thiệu

**LiLi** giải quyết bài toán: nông dân nhỏ lẻ khó tiếp cận thị trường số, còn người tiêu dùng khó tìm mua thực phẩm tươi sạch, truy xuất được nguồn gốc. Nền tảng cho phép:

- **Nông dân (FARMER)** đăng ký tài khoản, được quản trị viên duyệt, và tự quản lý sản phẩm, mã giảm giá, doanh số, ví tiền & yêu cầu rút tiền ngay trên Dashboard.
- **Khách hàng (USER)** duyệt sản phẩm theo Chợ/Danh mục/Tìm kiếm, thêm vào giỏ, đặt nhiều bước (multi-step checkout) và thanh toán COD hoặc Stripe.
- **Quản trị viên (ADMIN) / Điều hành viên (MODERATOR)** quản trị toàn bộ: sản phẩm, danh mục, chợ, đơn hàng, khách hàng, nông dân, nhân viên, blog, banner, mã giảm giá, ví & yêu cầu rút tiền, phiếu hỗ trợ.

Giao diện tiếng Việt, tối ưu dark mode, dữ liệu địa chỉ Việt Nam đầy đủ (tỉnh/thành – phường/xã).

---

## ✨ Tính năng chính

### 🛍️ Cửa hàng (Front-end)

- Trang chủ với banner khuyến mãi, carousel sản phẩm, danh mục & chợ nổi bật.
- Danh sách sản phẩm, chi tiết sản phẩm (`/products/[slug]`) với thư viện ảnh (Swiper), chia sẻ mạng xã hội (`react-share`).
- Trang Chợ riêng theo slug (`/market/[slug]`), lọc theo danh mục (`/category/[slug]`), tìm kiếm (`/search`).
- Giỏ hàng (Redux Toolkit, lưu persistent) + Checkout nhiều bước: thông tin giao hàng (địa chỉ Việt Nam) → phương thức thanh toán → đặt hàng.
- Xác nhận đơn hàng (`/order-confirmation/[id]`) — tự đối chiếu trạng thái thanh toán Stripe.
- Blog / Cộng đồng đào tạo (`/blogs`, `/blogs/[slug]`).
- Đăng ký khách hàng, đăng ký nông dân (`/register-farmer`), onboarding nhiều bước, xác minh email, quên & đặt lại mật khẩu.
- Bảng giá gói dịch vụ cho nông dân (`/farmer-pricing`), trang hỗ trợ (`/support`).

### 🖥️ Back-office (Dashboard)

| Nhóm chức năng       | Chi tiết                                                                      |
| -------------------- | ----------------------------------------------------------------------------- |
| Tổng quan            | Thẻ thống kê, biểu đồ doanh thu/đơn hàng 7 ngày (Chart.js), sản phẩm bán chạy |
| Sản phẩm             | Tạo / sửa / chi tiết, tồn kho, giá sỉ, ảnh Cloudinary                         |
| Danh mục & Chợ       | CRUD danh mục, chợ (Market)                                                   |
| Đơn hàng             | Danh sách, chi tiết, hóa đơn in (`/orders/[id]/invoice`), cập nhật trạng thái |
| Doanh số             | Lịch sử `Sale` theo nông dân                                                  |
| Nông dân             | Danh sách, duyệt tài khoản (`status` / `isActive`), hồ sơ chi tiết            |
| Khách hàng           | Quản lý tài khoản USER                                                        |
| Mã giảm giá & Banner | CRUD, bật/tắt, ngày hết hạn                                                   |
| Cộng đồng (Blog)     | Tạo / sửa bài viết (trình soạn thảo Rich Text)                                |
| Nhân viên (Staff)    | Quản lý bảng Staff (mã nhân viên, CCCD…)                                      |
| Ví & Rút tiền        | Số dư nông dân (hoa hồng nền tảng 10%), duyệt yêu cầu rút tiền                |
| Hỗ trợ               | Phiếu hỗ trợ (OPEN / ANSWERED / CLOSED) với hội thoại tin nhắn                |
| Khác                 | Attributes, Cài đặt, Hồ sơ cá nhân                                            |

### 🔐 Phân quyền

- 4 vai trò: `ADMIN`, `MODERATOR`, `FARMER`, `USER` (nhãn Việt hóa tại `src/lib/role-labels.js`).
- Sidebar Dashboard hiển thị menu theo vai trò — nông dân **chưa được duyệt** chỉ thấy mục Hỗ trợ + cửa hàng.
- Bảo vệ nhiều lớp: `src/proxy.js` (middleware của Next.js 16) redirect chưa đăng nhập → `/login`, mọi trang/API Dashboard đều gọi `getServerSession` + kiểm tra role, API validate bằng **zod**.

---

## 🛠️ Công nghệ sử dụng

| Hạng mục           | Công nghệ                                                                                       |
| ------------------ | ----------------------------------------------------------------------------------------------- |
| Framework          | Next.js **16.3.4** (App Router, route groups `(front-end)` / `(back-office)`, React Compiler)   |
| UI                 | React 19, **Tailwind CSS v4**, shadcn/ui, Radix UI / Base UI, lucide-react, sonner, sweetalert2 |
| Trạng thái         | **Redux Toolkit** (cart, checkout, onboarding slices) + `next-themes` (dark mode)               |
| Form & Validation  | **react-hook-form** + **Zod v4** (`@hookform/resolvers`, `src/lib/validations/`)                |
| Database           | **MongoDB** + **Prisma ORM 5.22** (`prisma/schema.prisma`, 20 models)                           |
| Auth               | **NextAuth v4** (credentials + JWT, Prisma Adapter), bcrypt                                     |
| Thanh toán         | **Stripe Checkout** (test mode, VND zero-decimal) + COD                                         |
| Email              | Nodemailer (Gmail) + **React Email** (xác minh email, quên mật khẩu)                            |
| Ảnh                | **Cloudinary**                                                                                  |
| Bảng & Biểu đồ     | @tanstack/react-table, Chart.js / react-chartjs-2                                               |
| Biểu mẫu & Sliders | react-quill-new (Rich Text), Swiper, embla-carousel, react-multi-carousel                       |
| Khác               | vietnam-address-database, react-share, react-to-print, faker (seed)                             |
| Lint / Format      | **Biome 2.4.16** + **ESLint 9** (`eslint-config-next`)                                          |
| Ngôn ngữ           | JavaScript (JSX) — `jsconfig.json`, alias `@/*` → `src/*`                                       |

---

## 📁 Cấu trúc dự án

```
3-multi-vendor-ecommerce/
├── prisma/
│   ├── schema.prisma          # 20 models: User, FarmerProfile, Product, Order, Sale...
│   └── seed-demo.js           # (tham khảo) script seed
├── public/                    # ảnh tĩnh, icon, banner
├── scripts/
│   ├── seed-demo.js           # seed dữ liệu demo (npm run seed:demo)
│   └── verify-demo.js         # kiểm tra dữ liệu demo sau khi seed
├── src/
│   ├── app/
│   │   ├── (front-end)/       # trang khách hàng: home, products, cart, checkout, blogs...
│   │   ├── (back-office)/
│   │   │   └── dashboard/     # admin/farmer dashboard: products, orders, wallet...
│   │   └── api/               # REST API: auth, users, products, orders, wallet...
│   ├── components/
│   │   ├── front-end/         # components giao diện cửa hàng (filters, banners...)
│   │   ├── back-office/       # sidebar, charts, forms quản trị
│   │   ├── checkout/          # các bước checkout (step-forms)
│   │   ├── data-table/        # bảng dữ liệu + columns dùng chung
│   │   ├── onboarding/        # wizard onboarding nông dân
│   │   ├── ui/                # components shadcn/ui
│   │   └── EmailTemplate.jsx  # template email React Email
│   ├── lib/                   # authOptions, stripe, mailer, validations (zod)
│   ├── store/                 # Redux Toolkit slices
│   ├── context/               # context providers
│   └── proxy.js               # middleware xác thực (Next.js 16)
├── .env.example               # mẫu biến môi trường
├── DEMO-DATA.md               # tài liệu dữ liệu demo
└── 42.md                      # tracking tính năng còn thiếu / đã hoàn thiện
```

---

## 🚀 Hướng dẫn cài đặt

### Yêu cầu tiên quyết (Prerequisites)

- **Node.js** ≥ 18 (kiểm thử trên Node 26) — `node -v`
- **npm** (hoặc yarn / pnpm / bun)
- **MongoDB** — dùng [MongoDB Atlas](https://www.mongodb.com/atlas) (khuyến nghị) hoặc MongoDB local
- **Tài khoản Stripe** (test mode) — <https://dashboard.stripe.com/test/apikeys>
- **Cloudinary** — lấy `cloud_name`, `api_key`, `api_secret`
- **Gmail** — tạo [App Password](https://myaccount.google.com/apppasswords) để gửi email

### Các bước cài đặt

```bash
# 1. Clone kho lưu trữ
git clone <repo-url>
cd 3-multi-vendor-ecommerce

# 2. Cài đặt dependencies (tự động chạy `prisma generate` qua postinstall)
npm install

# 3. Cấu hình biến môi trường
copy .env.example .env        # Windows
# cp .env.example .env        # macOS/Linux
# → điền các giá trị thật vào file .env

# 4. Seed dữ liệu demo (khuyến nghị — có dữ liệu để thử mọi chức năng)
npm run seed:demo

# 5. Chạy server phát triển
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000) với trình duyệt để xem kết quả.

> **Lưu ý:** script `predev` tự động chạy `npx kill-port 3000` để giải phóng cổng trước khi khởi động dev server.

---

## 🔑 Biến môi trường (Environment Variables)

Sao chép `.env.example` → `.env` và điền giá trị:

| Biến                                | Mô tả                                                     |
| ----------------------------------- | --------------------------------------------------------- |
| `DATABASE_URL`                      | Chuỗi kết nối MongoDB (Atlas hoặc local)                  |
| `NEXTAUTH_SECRET`                   | Secret cho NextAuth (tạo bằng `openssl rand -base64 32`)  |
| `NEXTAUTH_URL`                      | `http://localhost:3000` (khi deploy đổi sang domain thật) |
| `NEXT_PUBLIC_BASE_URL`              | URL cơ sở của ứng dụng                                    |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | Tên Cloud                                                 |
| `NEXT_PUBLIC_CLOUDINARY_API_KEY`    | API key Cloudinary                                        |
| `CLOUDINARY_API_SECRET`             | API secret Cloudinary                                     |
| `GMAIL_USER`                        | Tài khoản Gmail gửi email                                 |
| `GMAIL_APP_PASSWORD`                | App Password của Gmail                                    |
| `EMAIL_FROM`                        | Địa chỉ email người gửi                                   |
| `STRIPE_SECRET_KEY`                 | Secret key Stripe (test mode, dạng `sk_test_...`)         |

> ⚠️ **Bảo mật:** không commit file `.env` chứa thông tin thật vào git (đã có trong `.gitignore`).

---

## 🕹️ Cách sử dụng & Lệnh phổ biến

| Lệnh                                | Mô tả                                                    |
| ----------------------------------- | -------------------------------------------------------- |
| `npm run dev`                       | Chạy dev server tại `http://localhost:3000`              |
| `npm run build`                     | Build production                                         |
| `npm start`                         | Chạy server production (sau khi build)                   |
| `npm run lint` / `npm run lint:fix` | Kiểm tra / sửa lỗi bằng ESLint                           |
| `npm run biome:check`               | Format + lint toàn bộ bằng Biome (ghi file)              |
| `npm run biome:ci`                  | Kiểm tra Biome kiểu CI (không ghi file)                  |
| `npm run seed:demo`                 | Seed / làm mới dữ liệu demo (idempotent — chạy lại được) |
| `node scripts/verify-demo.js`       | Kiểm tra tài khoản, đơn doanh thu, số dư ví sau seed     |
| `npx prisma studio`                 | Mở Prisma Studio xem dữ liệu DB                          |

### Ví dụ quy trình thử nghiệm nhanh

```bash
npm install
npm run seed:demo          # nạp dữ liệu demo
npm run dev                # chạy ứng dụng
node scripts/verify-demo.js # (tùy chọn) xác nhận dữ liệu
```

---

## 🧪 Dữ liệu demo & Tài khoản demo

Chi tiết đầy đủ xem [DEMO-DATA.md](./DEMO-DATA.md).

**Mật khẩu chung cho mọi tài khoản demo: `Demo@1234`**

| Vai trò             | Email                     | Ghi chú                    |
| ------------------- | ------------------------- | -------------------------- |
| Quản trị viên       | `admin@lili.com`          | Truy cập toàn bộ Dashboard |
| Nhân viên (Staff)   | `lan.nguyen@lili.vn`      | Bảng Staff                 |
| Nông dân (đã duyệt) | `farmer@lili.com`         | Gói Gold, 54 sản phẩm      |
| Nông dân (đã duyệt) | `thao.nguyen@example.com` | Gói Silver, 8 sản phẩm     |
| Khách hàng          | `mai.nguyen@example.com`  | 7 đơn hàng                 |
| Khách hàng          | `hai.tran@example.com`    | 7 đơn hàng                 |
| Khách hàng          | `duong.le@example.com`    | 7 đơn hàng                 |

Bộ dữ liệu gồm: 7 users · 62 sản phẩm · 7 danh mục · 5 chợ · 10 bài viết · 32 đơn hàng (mã bắt đầu `DEMO...`) · 68 bản ghi doanh số · 5 yêu cầu rút tiền · 3 phiếu hỗ trợ.

**Thanh toán Stripe (test mode):** dùng thẻ `4242 4242 4242 4242`, hạn tùy ý, CVC tùy ý.

---

## 🏗️ Kiến trúc & Cơ chế hoạt động

### Xác thực & Phân quyền

- **NextAuth v4**, chiến lược **JWT**, chỉ provider credentials (email + mật khẩu bcrypt).
- Đăng ký → tạo `verificationToken` → email link xác minh (`/verify-email?userId=...`).
- Quên mật khẩu → email token uuid → `/reset-password` → `PATCH /api/users/update-password`.
- Callback JWT làm mới `status` / `emailVerified` từ DB mỗi ~30 giây → duyệt nông dân có hiệu lực ngay mà không cần đăng nhập lại.
- Bảo vệ route: `src/proxy.js` (bộ thay thế middleware của Next.js 16) khớp `["/dashboard/:path*", "/checkout"]`.

### Đơn hàng & Thanh toán

- `POST /api/orders` tạo đơn hàng **và** (nếu chọn `credit-card`) tạo **Stripe Checkout Session** (VND là loại tiền zero-decimal).
- Trang `/order-confirmation/[id]` gọi lại Stripe để _retrieve_ session, từ đó xác nhận `paymentStatus: "paid"`.
- Phương thức `cod` (thanh toán khi nhận hàng) để trạng thái `unpaid` đến khi giao hàng.
- **Ví nông dân:** số dư tính lại từ bảng `Sale` (nền tảng giữ **10% hoa hồng**); nông dân tạo `WithdrawalRequest` (PENDING bị trừ khỏi số khả dụng), admin duyệt APPROVED / REJECTED.

### Quy trình đặt hàng

```
Giỏ hàng (Redux) → Checkout step 1: địa chỉ (vietnam-address-database)
                 → Checkout step 2: phương thức thanh toán (COD | Stripe)
                 → POST /api/orders → (Stripe Checkout nếu có)
                 → /order-confirmation/[id] → đối chiếu thanh toán
```

---

## ✅ Kiểm thử (Tests)

Dự án hiện chưa có bộ test unit/E2E tự động. Kiểm thử chủ yếu bằng script kiểm tra dữ liệu:

```bash
# Kiểm tra tài khoản demo (bcrypt), slug sản phẩm, phân bố đơn,
# doanh thu hôm nay / tuần / tháng / mọi thời điểm, số dư ví
node scripts/verify-demo.js
```

Kiểm thử thủ công khuyến nghị:

1. Đăng nhập cả 4 loại tài khoản → kiểm tra sidebar theo vai trò.
2. Đặt đơn COD và đơn Stripe (thẻ `4242...`) → kiểm tra trạng thái ở Dashboard.
3. Nông dân: tạo sản phẩm, tạo mã giảm giá, gửi yêu cầu rút tiền, gửi phiếu hỗ trợ.
4. Admin: duyệt nông dân mới đăng ký, duyệt rút tiền, trả lời phiếu hỗ trợ.
5. Đăng ký tài khoản mới → kiểm tra email xác minh → quên mật khẩu → đặt lại mật khẩu.

---

## 🔧 Giải quyết sự cố (Troubleshooting / FAQ)

| Vấn đề                                             | Nguyên nhân & Cách khắc phục                                                                                                      |
| -------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Lỗi cổng 3000 đã được sử dụng                      | `predev` tự chạy `npx kill-port 3000`; nếu chưa cài: `npx kill-port 3000` thủ công, hoặc chạy `npx kill-port 3000 && npm run dev` |
| Lỗi `Environment variable not found: DATABASE_URL` | Chưa tạo/sao chép `.env` → chạy `copy .env.example .env` và điền giá trị                                                          |
| `PrismaClient` lỗi / schema thay đổi               | Chạy `npx prisma generate` (thường đã tự chạy qua `postinstall`)                                                                  |
| App lỗi sau khi đổi schema                         | Xóa cache: `Remove-Item -Recurse -Force .next` rồi chạy lại `npm run dev`                                                         |
| Email không gửi được                               | Kiểm tra `GMAIL_USER`, `GMAIL_APP_PASSWORD` (App Password, không phải mật khẩu thường), `EMAIL_FROM`                              |
| Stripe báo lỗi tiền tệ                             | Đảm bảo `STRIPE_SECRET_KEY` là **test key**; đơn VND là zero-decimal — không chia 100                                             |
| Đơn thanh toán online luôn `unpaid`                | Trang xác nhận phải _retrieve_ Stripe session — kiểm tra `NEXT_PUBLIC_BASE_URL` khớp URL đang truy cập                            |
| Ảnh không upload được                              | Kiểm tra 3 biến Cloudinary (`NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`, `NEXT_PUBLIC_CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`)       |
| Nông dân đăng nhập nhưng thấy "chờ duyệt"          | Admin cần duyệt: `status = true` của User **và** `farmerProfile.isActive = true` (Dashboard → Nông dân)                           |
| Dữ liệu demo không có / bị lỗi                     | Chạy lại `npm run seed:demo` (idempotent, không tạo trùng) rồi `node scripts/verify-demo.js`                                      |
| `npm run seed:blog` báo không tìm thấy file        | Script `scripts/seed-blog-content.js` hiện chưa tồn tại trong repo — dùng `npm run seed:demo` thay thế                            |

---

## 🤝 Đóng góp (Contributing)

Mọi đóng góp đều được hoan nghênh!

1. Fork kho lưu trữ và tạo branch mới: `git checkout -b feature/ten-tinh-nang`
2. Làm theo quy ước code hiện tại: JSX + JavaScript, alias `@/*`, form dùng react-hook-form + zod.
3. Format & lint trước khi commit:
   ```bash
   npm run biome:check   # format + lint bằng Biome
   npm run lint          # kiểm tra bằng ESLint
   ```
4. Commit theo [Conventional Commits](https://www.conventionalcommits.org/): `feat(scope): ...`, `fix(scope): ...`
   (ví dụ: `feat(payment): integrate Stripe Checkout for online payments`)
5. Push và mở Pull Request, mô tả rõ thay đổi & cách kiểm thử.

---

## 👥 Tác giả & Lời cảm ơn

- Cảm ơn các tài liệu & cộng đồng: [Next.js Docs](https://nextjs.org/docs), [Prisma Docs](https://www.prisma.io/docs), [NextAuth Docs](https://next-auth.js.org/), [Stripe Docs](https://stripe.com/docs), [shadcn/ui](https://ui.shadcn.com/).
