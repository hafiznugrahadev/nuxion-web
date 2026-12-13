/**
 * Centralized site content — every user-visible string lives here, in both
 * locales. The CV/About data is the section to edit when pasting real
 * content: look for the `TODO(CV)` markers below.
 */

export const languages = {
  en: "English",
  id: "Bahasa Indonesia",
} as const;

export type Locale = keyof typeof languages;

/** Years of experience, computed from the year the user started (2016).
    Recomputed on every build — no hardcoded number to keep in sync. */
const START_YEAR = 2016;
export const YEARS_OF_EXPERIENCE = Math.max(1, new Date().getFullYear() - START_YEAR);
export const defaultLocale: Locale = "en";

/* ────────────────────────────────────────────────────────────────────────
 * English (default locale)
 * ──────────────────────────────────────────────────────────────────────── */
const en = {
  meta: {
    title: "Nuxion · NestJS + Nuxt starter kit",
    description:
      "A NestJS + Nuxt monorepo starter kit: authentication, role-based access, a users datatable, and reusable components to build on.",
  },

  header: {
    subtitle: "NestJS + Nuxt Monorepo",
    menu: "Menu",
    close: "Close",
    nav: [
      { href: "#features", label: "Features", icon: "grid_view" },
      { href: "#quickstart", label: "Quickstart", icon: "terminal" },
      { href: "#stack", label: "Tech Stack", icon: "layers" },
      { href: "#about", label: "About me", icon: "person" },
    ],
    github: "GitHub",
    theme: { system: "System theme", light: "Light theme", dark: "Dark theme" },
    language: "Language",
  },

  hero: {
    badge: "Nuxion",
    version: "v0.1.0",
    titleTop: "NestJS + Nuxt",
    titleBrand: "Nuxion",
    pitch:
      "A NestJS + Nuxt monorepo starter kit: authentication, role-based access, a users datatable, and reusable components to build on.",
    ctaInstall: "Install with Bun",
    ctaGithub: "View on GitHub",
    checks: [
      "15m JWT access + 7d refresh rotation",
      "Role guards on admin routes",
      "Docker dev stack included",
    ],
    terminal: {
      title: "turbo · parallel",
      status: "dev:ready",
      comment: "// bun run serve",
      lines: [
        { tag: "[web:nuxt]", text: "ready on http://localhost:3000" },
        { tag: "[api:nest]", text: "ready on http://localhost:8000" },
        { tag: "[shared-types]", text: "built dist/ (ESM + CJS)" },
      ],
      services: "PostgreSQL 17 • Redis 7 • RustFS • Mailpit",
      test: "bun run test",
      footer: "bun create nuxion",
      copy: "Copy scaffold",
    },
  },

  quickstart: {
    eyebrow: "Quickstart",
    title: "Start your project in one command",
    desc: "The scaffolder clones the kit, renames it to your project, writes .env with a generated JWT secret, installs dependencies, and starts a fresh git history.",
    scaffolderLabel: "Scaffolder (recommended)",
    scaffolderCmd: "bun create nuxion@latest my-app",
    scaffolderNote:
      "You get Turbo tasks, an env template, shared type contracts, and working auth from the first run.",
    copy: "Copy",
    copied: "Copied!",
    manual: {
      pill: "Manual bootstrap",
      title: "Already cloned the repo?",
      desc: "Run the same setup by hand:",
      checklist: [
        "Bun workspaces + Turborepo tasks",
        "Single root .env for both apps",
        "Idempotent seed with demo roles",
      ],
      guaranteeTitle: "One package for DTO types",
      guaranteeDesc: "Both apps import shared types, so the DTOs stay in sync",
      terminalTitle: "manual-setup.sh",
      copyAll: "Copy all steps",
      steps: [
        {
          comment: "# 1. Install dependencies (Bun workspaces)",
          lines: [{ cmd: "bun", rest: " install" }],
        },
        {
          comment:
            "# 2. Rename it to your project (scope, containers, volumes, DB)",
          lines: [{ cmd: "bun", rest: " run init" }],
        },
        {
          comment: "# 3. Backing services (Postgres + Redis)",
          lines: [{ cmd: "docker", rest: " compose up -d postgres redis" }],
        },
        {
          comment: "# 4. Prisma client, migrations, seed data",
          lines: [
            { cmd: "bun", rest: " run --filter @nuxion/api prisma:generate" },
            { cmd: "bun", rest: " run --filter @nuxion/api prisma:deploy" },
            { cmd: "bun", rest: " run --filter @nuxion/api db:seed" },
          ],
        },
        {
          comment: "# 5. Run everything (API + web, one command)",
          lines: [{ cmd: "bun", rest: " run serve" }],
        },
      ],
    },
  },

  features: {
    eyebrow: "Features",
    title: "What's inside",
    desc: "Everything listed here is already in the repository and working.",
    typedNote: "Typed end to end",
    cards: [
      {
        pill: "Auth",
        title: "Auth & RBAC",
        desc: "Email and password login, a short-lived JWT access token, a rotating refresh cookie with reuse detection, and role guards on every admin route.",
        specs: ["15m access token", "7d refresh rotation", "RBAC guards"],
      },
      {
        pill: "TanStack Query 5",
        title: "Users datatable",
        desc: "User management with server-side pagination, search, and filters over a typed API client. Password hashes never leave the API.",
        footerLeft: "Server pagination + search",
        footerRight: "Typed API client",
      },
      {
        pill: "30+ M3 components",
        title: "Reusable UI",
        desc: "30+ Material Design 3 components: buttons, fields, overlays, a WYSIWYG editor, and empty, loading, and error states.",
        tags: ["Dialogs", "Drawers", "Editor"],
      },
      {
        pill: "Single source",
        title: "Shared contracts",
        desc: "One TypeScript package holds UserRole, API envelopes, and entity types, compiled to CJS/ESM and consumed by both apps.",
        importSnippet: {
          from: "from",
          module: "@nuxion/shared-types",
          names: "{ UserRole, ApiResponse }",
        },
      },
      {
        pill: "Ready to run",
        title: "Dev stack included",
        desc: "Docker Compose brings up Postgres, Redis, object storage, and Mailpit. One env file at the root drives both apps.",
        footerLeft: "Mailpit local SMTP inbox",
        footerRight: "One root .env",
      },
      {
        pill: "Pino + Mattermost",
        title: "Structured logging",
        desc: "JSON logs to stdout in production and readable output in dev. An optional Mattermost webhook driver posts errors to your channel and buffers them, so logging never blocks the app.",
        specs: ["Level-gated, default error", "Fire-and-forget + retry", "Skips HTTP access logs"],
      },
    ],
  },

  stack: {
    eyebrow: "Tech stack",
    title: "What it runs on",
    desc: "The libraries and services in the repo. The tabs show three of its config files.",
    chips: [
      "Bun 1.3",
      "Turborepo",
      "NestJS 12",
      "Nuxt 4",
      "Vue 3",
      "Tailwind v4",
      "Material Design 3",
      "Prisma 7",
      "PostgreSQL 17",
      "Redis 7",
      "TanStack Query 5",
      "Pinia",
      "VeeValidate + Zod",
      "Docker Compose",
    ],
    tabs: [
      {
        label: "shared-types",
        desc: "packages/shared-types: shared types and enums compiled once, consumed by both apps.",
        code: `packages/shared-types/src/
├─ enums/user-role.enum.ts      // UserRole
├─ types/api-response.ts        // ApiResponse envelope
├─ types/query.ts               // list query params
└─ entities/index.ts            // SafeUserEntity (omits hash)`,
      },
      {
        label: ".env",
        desc: "One root .env drives the API, the web app, and the Docker services.",
        code: `DATABASE_URL="postgresql://nuxion:nuxion@localhost:5432/nuxion"
REDIS_URL="redis://localhost:6379"
JWT_SECRET="<generated-by-scaffolder>"
JWT_ACCESS_TTL="15m"
JWT_REFRESH_TTL="7d"
API_PORT=8000
WEB_PORT=3000

# Optional: Mattermost log driver (off by default)
MATTERMOST_LOG_ENABLED=false
MATTERMOST_LOG_WEBHOOK_URL=
MATTERMOST_LOG_LEVEL=error`,
      },
      {
        label: "turbo.json",
        desc: "Parallel dev, cached builds, and a shared typecheck task across the workspace.",
        code: `{
  "tasks": {
    "build": { "dependsOn": ["^build"], "outputs": ["dist/**"] },
    "dev": { "cache": false, "persistent": true },
    "typecheck": { "dependsOn": ["^build"] },
    "test": { "dependsOn": ["^build"] }
  }
}`,
      },
    ],
  },

  /* ── About / CV section ──────────────────────────────────────────────
   * Content sourced from github.com/hafiznugrahadev — edit here to update
   * the CV. Keep the `en` and `id` blocks in sync.
   * ─────────────────────────────────────────────────────────────────── */
  about: {
    eyebrow: "Author",
    title: "About me",
    bio: [
      `I'm Hafiz Nugraha, a fullstack developer based in Tabalong, Indonesia. For ${YEARS_OF_EXPERIENCE}+ years I've been building production web applications for government and enterprise. Lately I focus on AI integration and self-hosted infrastructure.`,
      "I wrote Nuxion and keep it open source. I also take freelance projects on weekends, Friday evening to Sunday (GMT+8).",
    ],
    focusLabel: "What I do",
    focus: [
      "RAG and semantic search: Qdrant or pgvector with Ollama embeddings, depending on the use case",
      "LLM integration: Claude API, Gemini, and OpenAI for natural language features",
      "Laravel + Filament: admin panels and CRUD apps",
      "NestJS APIs: OAuth2 and audit logging",
      "Nuxt 4 + Vue 3 frontends: the Nuxion stack, with Tailwind, Pinia, and TanStack Query",
      "Flutter: iOS and Android apps from one codebase",
      "Self-hosted infrastructure: Proxmox, Docker, S3-compatible storage",
    ],
    projectsLabel: "Featured production work",
    projects: [
      {
        name: "JDIH Tabalong",
        desc: "Legal document platform with AI chat over 3,000+ regulations, semantic search, and Flutter apps for iOS and Android.",
        link: "https://jdih.tabalongkab.go.id",
        tags: ["Laravel", "Inertia", "React", "Qdrant", "Redis"],
        featured: true,
      },
      {
        name: "Erzeharmoni",
        desc: "ERP for a property company: purchase orders (Rp 37B+ volume), kavling and cluster sales, inventory, suppliers, and HR. I was the lead developer.",
        link: "https://erzeharmoni.com",
        tags: ["Laravel", "Inertia", "React", "MySQL"],
        featured: false,
      },
      {
        name: "e-Office Tabalong",
        desc: "HR and payroll system. I led the admin and web development for GPS attendance and TPP management. Live since 2018.",
        link: "https://e-office.tabalongkab.go.id",
        tags: ["Laravel", "MySQL", "Filament"],
        featured: false,
      },
      {
        name: "SIDARA",
        desc: "Multi-agency open data platform integrating 51 government agencies, with RAG-powered AI on pgvector.",
        link: "https://sidara.tabalongkab.go.id",
        tags: ["Laravel", "Inertia", "React", "pgvector", "Redis"],
        featured: false,
      },
      {
        name: "Desa Platform",
        desc: "Multi-tenant website platform for villages, with wildcard SSL for every village site. Laravel CMS, a NestJS + TanStack Start API, and the SmartDesa Flutter app.",
        link: "https://desa.tabalongkab.go.id",
        tags: ["Laravel", "NestJS", "TanStack Start", "Flutter", "PostgreSQL", "Redis"],
        featured: false,
      },
      {
        name: "Polygon",
        desc: "IT service portal for the regency government: tickets, kanban, official travel (SPD), server inventory, uptime monitoring, a WhatsApp chatbot for public outage reports, and an Android app with SSO.",
        link: "https://polygon.tabalongkab.go.id",
        tags: ["NestJS", "Nuxt", "PostgreSQL", "Redis"],
        featured: false,
      },
      {
        name: "Halo Tabalong",
        desc: "Public service complaint portal. Citizens send photo and GPS reports that become SLA-tracked tickets, across 131 villages and 40+ agencies. Signs in through SSO Tabalong.",
        link: "https://halo.tabalongkab.go.id",
        tags: ["NestJS", "Nuxt", "PostgreSQL", "Redis"],
        featured: false,
      },
      {
        name: "Nuxion",
        desc: "This open-source NestJS + Nuxt monorepo starter kit, with auth, RBAC, and a users datatable included.",
        link: "https://github.com/hafiznugrahadev/nuxion",
        tags: ["NestJS", "Nuxt", "Bun", "Prisma"],
        featured: false,
      },
    ],
    availability: {
      title: "Available for freelance",
      desc: "Weekends only, Friday evening to Sunday (GMT+8). In that window I reply within 2 hours.",
      items: [
        "RAG and semantic search with Qdrant or pgvector",
        "LLM integration and AI features",
        "Laravel + Filament admin panels",
        "Laravel + Inertia business apps with React or Vue",
        "NestJS APIs",
        "Nuxt frontends with Vue 3, Tailwind, Pinia, and TanStack Query",
      ],
    },
    contactLabel: "Contact",
    contactDesc: "GitHub or email:",
    contact: [
      { label: "GitHub", href: "https://github.com/hafiznugrahadev", icon: "code" },
      { label: "hafiznugraha.dev@gmail.com", href: "mailto:hafiznugraha.dev@gmail.com", icon: "mail" },
    ],
  },

  cta: {
    eyebrow: "One command",
    title: "Skip the auth and datatable setup.",
    desc: "Scaffold a NestJS + Nuxt monorepo where login, roles, and user management already work.",
    copyCta: "Copy scaffolder command",
    docsCta: "Read the docs",
    copied: "Copied!",
  },

  footer: {
    tagline: "Full-stack NestJS + Nuxt monorepo",
    links: [
      { label: "GitHub Repo", href: "https://github.com/hafiznugrahadev/nuxion" },
      { label: "Releases", href: "https://github.com/hafiznugrahadev/nuxion/releases" },
      { label: "MIT License", href: "https://github.com/hafiznugrahadev/nuxion/blob/main/LICENSE" },
    ],
    copyright: "© 2026 Nuxion · Open-source under the MIT License.",
    chips: ["NestJS 12", "Nuxt 4", "Turborepo"],
  },
};

export type Dictionary = typeof en;

/* ────────────────────────────────────────────────────────────────────────
 * Bahasa Indonesia
 * ──────────────────────────────────────────────────────────────────────── */
const id: Dictionary = {
  meta: {
    title: "Nuxion · Starter kit NestJS + Nuxt",
    description:
      "Nuxion menyatukan API NestJS dan aplikasi Nuxt dalam satu repositori. Fitur bawaan mencakup login, pengaturan hak akses, dan tabel pengguna.",
  },

  header: {
    subtitle: "Monorepo NestJS + Nuxt",
    menu: "Menu",
    close: "Tutup",
    nav: [
      { href: "#features", label: "Fitur", icon: "grid_view" },
      { href: "#quickstart", label: "Quickstart", icon: "terminal" },
      { href: "#stack", label: "Tech Stack", icon: "layers" },
      { href: "#about", label: "Tentang saya", icon: "person" },
    ],
    github: "GitHub",
    theme: { system: "Tema sistem", light: "Tema terang", dark: "Tema gelap" },
    language: "Bahasa",
  },

  hero: {
    badge: "Nuxion",
    version: "v0.1.0",
    titleTop: "NestJS + Nuxt",
    titleBrand: "Nuxion",
    pitch:
      "Nuxion menggabungkan API NestJS dan aplikasi Nuxt dalam satu repositori. Fitur login, pembatasan akses berdasarkan peran, dan tabel pengguna dengan kolom pencarian sudah tersedia.",
    ctaInstall: "Install dengan Bun",
    ctaGithub: "Lihat di GitHub",
    checks: [
      "JWT access 15 menit + rotasi refresh 7 hari",
      "Role guard di semua route admin",
      "Docker dev stack sudah termasuk",
    ],
    terminal: {
      title: "turbo · parallel",
      status: "dev:ready",
      comment: "// bun run serve",
      lines: [
        { tag: "[web:nuxt]", text: "siap di http://localhost:3000" },
        { tag: "[api:nest]", text: "siap di http://localhost:8000" },
        { tag: "[shared-types]", text: "build dist/ (ESM + CJS)" },
      ],
      services: "PostgreSQL 17 • Redis 7 • RustFS • Mailpit",
      test: "bun run test",
      footer: "bun create nuxion",
      copy: "Copy scaffold",
    },
  },

  quickstart: {
    eyebrow: "Quickstart",
    title: "Mulai proyekmu dalam satu perintah",
    desc: "Perintah ini menyalin repositori Nuxion, membuat file .env berisi kunci rahasia JWT, memasang dependensi, lalu membuat riwayat Git baru.",
    scaffolderLabel: "Proyek baru",
    scaffolderCmd: "bun create nuxion@latest my-app",
    scaffolderNote:
      "Ganti my-app dengan nama proyekmu.",
    copy: "Salin",
    copied: "Tersalin!",
    manual: {
      pill: "Repositori lokal",
      title: "Instalasi manual",
      desc: "Jika repositori sudah ada di komputer kamu, jalankan perintah berikut dari folder proyek.",
      checklist: [
        "Bun workspaces + task Turborepo",
        "Satu .env di root untuk kedua app",
        "Seed idempoten dengan role demo",
      ],
      guaranteeTitle: "Satu package untuk tipe DTO",
      guaranteeDesc: "Kedua app memakai shared types, jadi DTO tetap sinkron",
      terminalTitle: "manual-setup.sh",
      copyAll: "Salin semua langkah",
      steps: [
        {
          comment: "# 1. Pasang dependencies (Bun workspaces)",
          lines: [{ cmd: "bun", rest: " install" }],
        },
        {
          comment:
            "# 2. Ganti nama sesuai proyekmu (scope, container, volume, DB)",
          lines: [{ cmd: "bun", rest: " run init" }],
        },
        {
          comment: "# 3. Layanan pendukung (Postgres + Redis)",
          lines: [{ cmd: "docker", rest: " compose up -d postgres redis" }],
        },
        {
          comment: "# 4. Prisma client, migrasi, seed data",
          lines: [
            { cmd: "bun", rest: " run --filter @nuxion/api prisma:generate" },
            { cmd: "bun", rest: " run --filter @nuxion/api prisma:deploy" },
            { cmd: "bun", rest: " run --filter @nuxion/api db:seed" },
          ],
        },
        {
          comment: "# 5. Jalankan semuanya (API + web, satu perintah)",
          lines: [{ cmd: "bun", rest: " run serve" }],
        },
      ],
    },
  },

  features: {
    eyebrow: "Fitur",
    title: "Isinya",
    desc: "Semua yang tercantum di sini sudah ada di repository dan sudah berjalan.",
    typedNote: "Typed dari ujung ke ujung",
    cards: [
      {
        pill: "Auth",
        title: "Auth & RBAC",
        desc: "Login email dan password, access token JWT berumur pendek, refresh cookie yang berotasi dengan deteksi reuse, dan role guard di setiap route admin.",
        specs: ["Access token 15m", "Rotasi refresh 7d", "RBAC guards"],
      },
      {
        pill: "TanStack Query 5",
        title: "Datatable pengguna",
        desc: "Manajemen pengguna dengan pagination, pencarian, dan filter di sisi server lewat API client yang typed. Hash password tidak pernah keluar dari API.",
        footerLeft: "Pagination + pencarian di server",
        footerRight: "API client typed",
      },
      {
        pill: "30+ komponen M3",
        title: "UI reusable",
        desc: "30+ komponen Material Design 3: button, field, overlay, editor WYSIWYG, serta state empty, loading, dan error.",
        tags: ["Dialog", "Drawer", "Editor"],
      },
      {
        pill: "Satu sumber",
        title: "Shared contracts",
        desc: "Satu package TypeScript menyimpan UserRole, API envelope, dan tipe entity, dikompilasi ke CJS/ESM dan dipakai kedua app.",
        importSnippet: {
          from: "from",
          module: "@nuxion/shared-types",
          names: "{ UserRole, ApiResponse }",
        },
      },
      {
        pill: "Siap jalan",
        title: "Dev stack termasuk",
        desc: "Docker Compose menyalakan Postgres, Redis, object storage, dan Mailpit. Kedua app membaca satu file .env di root.",
        footerLeft: "Inbox SMTP lokal via Mailpit",
        footerRight: "Satu .env di root",
      },
      {
        pill: "Pino + Mattermost",
        title: "Logging terstruktur",
        desc: "Log JSON ke stdout di produksi dan output yang mudah dibaca di dev. Driver webhook Mattermost opsional mengirim error ke channel kamu dan menampungnya di buffer, jadi logging tidak pernah menahan app.",
        specs: ["Level bawaan: error", "Kirim ulang jika gagal", "Abaikan log akses HTTP"],
      },
    ],
  },

  stack: {
    eyebrow: "Tech stack",
    title: "Teknologi di balik Nuxion",
    desc: "API dan aplikasi web memakai tipe TypeScript yang sama. Keduanya juga membaca konfigurasi dari satu file .env.",
    chips: [
      "Bun 1.3",
      "Turborepo",
      "NestJS 12",
      "Nuxt 4",
      "Vue 3",
      "Tailwind v4",
      "Material Design 3",
      "Prisma 7",
      "PostgreSQL 17",
      "Redis 7",
      "TanStack Query 5",
      "Pinia",
      "VeeValidate + Zod",
      "Docker Compose",
    ],
    tabs: [
      {
        label: "shared-types",
        desc: "packages/shared-types: tipe dan enum bersama yang dikompilasi sekali, dipakai kedua app.",
        code: `packages/shared-types/src/
├─ enums/user-role.enum.ts      // UserRole
├─ types/api-response.ts        // ApiResponse envelope
├─ types/query.ts               // parameter list query
└─ entities/index.ts            // SafeUserEntity (tanpa hash)`,
      },
      {
        label: ".env",
        desc: "API, web app, dan layanan Docker membaca satu .env di root.",
        code: `DATABASE_URL="postgresql://nuxion:nuxion@localhost:5432/nuxion"
REDIS_URL="redis://localhost:6379"
JWT_SECRET="<dibuat-oleh-scaffolder>"
JWT_ACCESS_TTL="15m"
JWT_REFRESH_TTL="7d"
API_PORT=8000
WEB_PORT=3000

# Opsional: driver log Mattermost (mati secara default)
MATTERMOST_LOG_ENABLED=false
MATTERMOST_LOG_WEBHOOK_URL=
MATTERMOST_LOG_LEVEL=error`,
      },
      {
        label: "turbo.json",
        desc: "Turborepo menjalankan kedua aplikasi secara paralel, menyimpan hasil build dalam cache, dan memeriksa tipe di seluruh workspace.",
        code: `{
  "tasks": {
    "build": { "dependsOn": ["^build"], "outputs": ["dist/**"] },
    "dev": { "cache": false, "persistent": true },
    "typecheck": { "dependsOn": ["^build"] },
    "test": { "dependsOn": ["^build"] }
  }
}`,
      },
    ],
  },

  /* ── Section Tentang / CV ────────────────────────────────────────────
   * Konten bersumber dari github.com/hafiznugrahadev — edit di sini untuk
   * memperbarui CV. Jaga blok `en` dan `id` tetap sinkron.
   * ─────────────────────────────────────────────────────────────────── */
  about: {
    eyebrow: "Pembuat",
    title: "Tentang saya",
    bio: [
      `Saya Hafiz Nugraha, pengembang web di Tabalong, Indonesia. Selama ${YEARS_OF_EXPERIENCE}+ tahun, saya membuat aplikasi web untuk instansi pemerintah dan perusahaan. Belakangan saya fokus pada integrasi AI dan pengelolaan server sendiri.`,
      "Saya yang membuat Nuxion dan merawatnya sebagai proyek open source. Saya juga menerima proyek freelance di akhir pekan, Jumat malam sampai Minggu (WITA, GMT+8).",
    ],
    focusLabel: "Yang saya kerjakan",
    focus: [
      "RAG dan semantic search: Qdrant atau pgvector dengan embedding Ollama, tergantung kebutuhan",
      "Integrasi LLM: Claude API, Gemini, dan OpenAI untuk fitur bahasa alami",
      "Laravel + Filament: panel admin dan aplikasi CRUD",
      "API NestJS: OAuth2 dan audit logging",
      "Frontend Nuxt 4 + Vue 3: stack Nuxion, dengan Tailwind, Pinia, dan TanStack Query",
      "Flutter: aplikasi iOS dan Android dari satu codebase",
      "Pengelolaan server dengan Proxmox, Docker, dan penyimpanan yang kompatibel dengan S3",
    ],
    projectsLabel: "Karya produksi pilihan",
    projects: [
      {
        name: "JDIH Tabalong",
        desc: "Platform dokumen hukum dengan AI chat untuk 3.000+ regulasi, semantic search, dan aplikasi Flutter untuk iOS dan Android.",
        link: "https://jdih.tabalongkab.go.id",
        tags: ["Laravel", "Inertia", "React", "Qdrant", "Redis"],
        featured: true,
      },
      {
        name: "Erzeharmoni",
        desc: "Saya memimpin pengembangan ERP untuk perusahaan properti. Sistem ini mencatat pesanan pembelian senilai lebih dari Rp37 miliar, penjualan kavling dan klaster, stok, pemasok, serta data karyawan.",
        link: "https://erzeharmoni.com",
        tags: ["Laravel", "Inertia", "React", "MySQL"],
        featured: false,
      },
      {
        name: "e-Office Tabalong",
        desc: "Sistem HR dan payroll. Saya memimpin pengembangan admin dan web untuk absensi GPS dan pengelolaan TPP. Berjalan sejak 2018.",
        link: "https://e-office.tabalongkab.go.id",
        tags: ["Laravel", "MySQL", "Filament"],
        featured: false,
      },
      {
        name: "SIDARA",
        desc: "Platform open data lintas OPD yang menghubungkan 51 instansi pemerintah, dengan AI berbasis RAG di atas pgvector.",
        link: "https://sidara.tabalongkab.go.id",
        tags: ["Laravel", "Inertia", "React", "pgvector", "Redis"],
        featured: false,
      },
      {
        name: "Desa Platform",
        desc: "Setiap desa mengelola situs sendiri di satu platform dengan wildcard SSL. Platform ini mencakup CMS Laravel, API NestJS dan TanStack Start, serta aplikasi Flutter SmartDesa.",
        link: "https://desa.tabalongkab.go.id",
        tags: ["Laravel", "NestJS", "TanStack Start", "Flutter", "PostgreSQL", "Redis"],
        featured: false,
      },
      {
        name: "Polygon",
        desc: "Portal layanan IT untuk pemerintah kabupaten: tiket, kanban, dokumen SPD, inventori server, monitoring uptime, chatbot WhatsApp untuk laporan gangguan dari masyarakat, dan aplikasi Android dengan SSO.",
        link: "https://polygon.tabalongkab.go.id",
        tags: ["NestJS", "Nuxt", "PostgreSQL", "Redis"],
        featured: false,
      },
      {
        name: "Halo Tabalong",
        desc: "Warga masuk lewat SSO Tabalong dan mengirim pengaduan dengan foto serta lokasi GPS. Portal ini melacak tenggat penanganan tiap tiket sesuai SLA dan mencakup 131 desa serta lebih dari 40 dinas.",
        link: "https://halo.tabalongkab.go.id",
        tags: ["NestJS", "Nuxt", "PostgreSQL", "Redis"],
        featured: false,
      },
      {
        name: "Nuxion",
        desc: "Starter kit monorepo NestJS + Nuxt open source ini, sudah berisi auth, RBAC, dan datatable pengguna.",
        link: "https://github.com/hafiznugrahadev/nuxion",
        tags: ["NestJS", "Nuxt", "Bun", "Prisma"],
        featured: false,
      },
    ],
    availability: {
      title: "Terbuka untuk freelance",
      desc: "Hanya akhir pekan, Jumat malam sampai Minggu (WITA, GMT+8). Di jam itu saya membalas dalam 2 jam.",
      items: [
        "RAG dan semantic search dengan Qdrant atau pgvector",
        "Integrasi LLM dan fitur AI",
        "Panel admin Laravel + Filament",
        "Aplikasi bisnis Laravel + Inertia dengan React atau Vue",
        "API NestJS",
        "Frontend Nuxt dengan Vue 3, Tailwind, Pinia, dan TanStack Query",
      ],
    },
    contactLabel: "Kontak",
    contactDesc: "Lewat GitHub atau email:",
    contact: [
      { label: "GitHub", href: "https://github.com/hafiznugrahadev", icon: "code" },
      { label: "hafiznugraha.dev@gmail.com", href: "mailto:hafiznugraha.dev@gmail.com", icon: "mail" },
    ],
  },

  cta: {
    eyebrow: "Satu perintah",
    title: "Buat proyek Nuxion dengan Bun",
    desc: "Salin perintah ini ke terminal untuk membuat proyek dengan fitur login dan pengelolaan pengguna.",
    copyCta: "Salin perintah",
    docsCta: "Baca dokumentasi",
    copied: "Tersalin!",
  },

  footer: {
    tagline: "Monorepo NestJS dan Nuxt",
    links: [
      { label: "Repo GitHub", href: "https://github.com/hafiznugrahadev/nuxion" },
      { label: "Releases", href: "https://github.com/hafiznugrahadev/nuxion/releases" },
      { label: "Lisensi MIT", href: "https://github.com/hafiznugrahadev/nuxion/blob/main/LICENSE" },
    ],
    copyright: "© 2026 Nuxion · Kode sumber tersedia dengan lisensi MIT.",
    chips: ["NestJS 12", "Nuxt 4", "Turborepo"],
  },
};

export const ui: Record<Locale, Dictionary> = { en, id };

/** Dictionary accessor for a locale. */
export function t(lang: Locale): Dictionary {
  return ui[lang];
}

/**
 * Given the current path, return the equivalent path for `target`.
 * '/' ↔ '/id/', '/features' ↔ '/id/features', etc.
 */
export function localizedPath(currentPath: string, target: Locale): string {
  const stripped = currentPath.replace(/^\/id(?=\/|$)/, "") || "/";
  return target === defaultLocale ? stripped : `/id${stripped === "/" ? "/" : stripped}`;
}
