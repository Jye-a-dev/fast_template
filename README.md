# FAST Element v3 Client Template

Template khởi tạo ứng dụng Web Components hiện đại sử dụng **FAST Element v3**, **TypeScript Strict**, **Vite**, **Tailwind CSS v4** và **Zod v4**, được cấu hình sẵn kiến trúc feature-based cùng bộ công cụ kiểm soát chất lượng code (ESLint, Prettier, Husky, Commitlint).

## Phiên bản thư viện đã cài đặt

| Thành phần        | Gói npm                                     | Phiên bản                     |
| ----------------- | ------------------------------------------- | ----------------------------- |
| Web Components    | `@microsoft/fast-element`                   | `3.1.4`                       |
| Build Tool        | `vite`                                      | `8.4.1`                       |
| Ngôn ngữ          | `typescript`                                | `6.0.3`                       |
| Styling           | `tailwindcss` / `@tailwindcss/vite`         | `4.3.5`                       |
| Schema Validation | `zod`                                       | `4.6.7`                       |
| Class Utilities   | `clsx` / `tailwind-merge`                   | `2.1.1` / `3.7.3`             |
| Icons             | `lucide-static`                             | `1.88.0`                      |
| Linter            | `eslint` / `typescript-eslint`              | `10.16.0` / `8.74.0`          |
| Formatter         | `prettier` / `prettier-plugin-tailwindcss`  | `3.10.2` / `0.8.1`            |
| Git Hooks         | `husky` / `lint-staged` / `@commitlint/cli` | `9.1.7` / `17.7.0` / `21.3.0` |

## Yêu cầu hệ thống

- **Node.js**: `>= 22` (khuyến nghị dùng phiên bản trong `.nvmrc`)
- **npm**: `>= 10`
- **Git**: Đã cài đặt để kích hoạt Husky hooks

## Khởi chạy nhanh (Quick Start)

```bash
# 1. Cài đặt dependencies
npm install

# 2. Tạo file biến môi trường (nếu chưa có)
cp .env.example .env

# 3. Khởi động dev server tại http://localhost:5000
npm run dev
```

Mở trình duyệt tại `http://localhost:5000`.

## Biến môi trường (`.env`)

Vite đọc cổng chạy theo thứ tự ưu tiên: `process.env.PORT` > `PORT` trong `.env` > `5000`. Toàn bộ biến `VITE_*` được kiểm tra chặt chẽ bằng Zod tại `src/config/env.ts`.

| Biến                | Mặc định                    | Mô tả                                         |
| ------------------- | --------------------------- | --------------------------------------------- |
| `PORT`              | `5000`                      | Cổng chạy `vite` dev server và `vite preview` |
| `VITE_APP_URL`      | `http://localhost:5000`     | URL gốc của ứng dụng client                   |
| `VITE_API_BASE_URL` | `http://localhost:8000/api` | Endpoint API backend mặc định                 |

## Cấu trúc thư mục

```text
fast_template/
├── .github/
│   └── pull_request_template.md
├── .husky/
│   ├── commit-msg
│   └── pre-commit
├── .vscode/
│   ├── extensions.json
│   └── settings.json
├── src/
│   ├── app/
│   │   └── app-root.ts
│   ├── components/
│   │   └── ui/
│   │       ├── index.ts
│   │       ├── ui-badge.ts
│   │       └── ui-icon.ts
│   ├── config/
│   │   └── env.ts
│   ├── features/
│   │   └── example/
│   │       ├── api/
│   │       │   └── task.api.ts
│   │       ├── components/
│   │       │   ├── example-workspace.ts
│   │       │   └── task-item.ts
│   │       ├── schemas/
│   │       │   └── task.schema.ts
│   │       ├── services/
│   │       │   └── task.service.ts
│   │       ├── types/
│   │       │   └── task.types.ts
│   │       └── index.ts
│   ├── styles/
│   │   └── main.css
│   ├── utils/
│   │   └── cn.ts
│   └── main.ts
├── .env.example
├── .gitignore
├── .nvmrc
├── .prettierignore
├── .prettierrc
├── AGENTS.md
├── CLAUDE.md
├── commitlint.config.mjs
├── eslint.config.mjs
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Lệnh npm scripts

| Lệnh                 | Chức năng                                   |
| -------------------- | ------------------------------------------- |
| `npm run dev`        | Chạy Vite dev server (mặc định port `5000`) |
| `npm run build`      | Build bundle production vào thư mục `dist/` |
| `npm run preview`    | Xem trước bản build production              |
| `npm run type-check` | Kiểm tra kiểu TypeScript (`tsc --noEmit`)   |
| `npm run lint`       | Kiểm tra lỗi lint toàn dự án bằng ESLint    |
| `npm run format`     | Định dạng toàn bộ mã nguồn bằng Prettier    |

## Quy ước Commit (Conventional Commits)

Dự án sử dụng `commitlint` + `husky` để kiểm tra tiêu đề commit theo chuẩn Conventional Commits:

```text
<type>(<scope>): <subject>
```

Các `type` phổ biến: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`.
Ví dụ: `feat(example): add zod validation to task form`.
