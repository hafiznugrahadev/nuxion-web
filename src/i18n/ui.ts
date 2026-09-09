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
      title: "turbo — parallel",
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
    eyebrow: "Fast-track CLI",
    title: "Start your project in one command",
    desc: "The scaffolder clones the kit, renames it to your project, writes .env with a generated JWT secret, installs dependencies, and commits fresh git history. Bun all the way down.",
    scaffolderLabel: "Recommended scaffolder",
    scaffolderCmd: "bun create nuxion@latest my-app",
    scaffolderNote:
      "Turbo tasks · env template · type-safe contracts · auth-ready — configured before you write a line.",
    copy: "Copy",
    copied: "Copied!",
    manual: {
      pill: "Manual bootstrap",
      title: "Working inside a clone instead?",
      desc: "The same stack, driven by hand:",
      checklist: [
        "Bun workspaces + Turborepo tasks",
        "Single root .env for both apps",
        "Idempotent seed with demo roles",
      ],
      guaranteeTitle: "Zero drift guarantee",
      guaranteeDesc: "Shared types keep DTOs in sync across both apps",
      terminalTitle: "manual-setup.sh",
      copyAll: "Copy all steps",
      steps: [
        {
          comment: "# 1. Install dependencies (Bun workspaces)",
          lines: [{ cmd: "bun", rest: " install" }],
        },
        {
          comment:
            "# 2. Make it YOUR project (rename scope, containers, volumes, DB)",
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
    eyebrow: "Batteries fully loaded",
    title: "What's inside",
    desc: "Everything below is in this repository right now, wired and working.",
    typedNote: "All modules end-to-end typed",
    cards: [
      {
        pill: "Security spec",
        title: "Auth & RBAC",
        desc: "Email/password login, short-lived JWT access, rotating refresh cookie with reuse detection, role guards on every admin route.",
        specs: ["15m access token", "7d refresh rotation", "RBAC guards"],
      },
      {
        pill: "TanStack Query 5",
        title: "Users datatable",
        desc: "Paginated, searchable, server-filtered user management over a typed API client. The password never leaves the API.",
        footerLeft: "Server pagination + search",
        footerRight: "Typed API client",
      },
      {
        pill: "30+ M3 components",
        title: "Reusable UI",
        desc: "30+ Material Design 3 components: buttons, fields, overlays, a WYSIWYG editor, and honest empty, loading, error states.",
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
        footerRight: "Plug and play",
      },
      {
        pill: "Pino + Mattermost",
        title: "Structured logging",
        desc: "Structured JSON to stdout in production, pretty output in dev — plus an optional Mattermost webhook driver that ships errors to your channel, buffered so the app never blocks on logging.",
        specs: ["Level-gated, default error", "Fire-and-forget + retry", "Skips HTTP access logs"],
      },
    ],
  },

  stack: {
    eyebrow: "Modern core",
    title: "The stack",
    desc: "Strictly typed, lean dependencies chosen for speed and zero framework friction.",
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
    eyebrow: "Who's behind this",
    title: "About me",
    bio: [
      `I'm Hafiz Nugraha, a fullstack developer based in Tabalong, Indonesia. For ${YEARS_OF_EXPERIENCE}+ years I've been shipping production web applications for government and enterprise — lately focused on AI integration and self-hosted infrastructure.`,
      "I'm the author of Nuxion, this open-source starter kit, and I take on select freelance engagements on weekends (Fri evening – Sun, GMT+8).",
    ],
    focusLabel: "What I do",
    focus: [
      "RAG & semantic search — Qdrant or pgvector + Ollama embeddings, depending on the use case",
      "LLM integration — Claude API, Gemini, OpenAI for natural language features",
      "Laravel + Filament — rapid admin/CRUD development",
      "NestJS APIs — OAuth2, audit logging, enterprise-grade security",
      "Nuxt 4 + Vue 3 frontends — the Nuxion stack, with Tailwind, Pinia, and TanStack Query",
      "Flutter — cross-platform iOS & Android apps from a single codebase",
      "Self-hosted infrastructure — Proxmox, Docker, S3-compatible storage",
    ],
    projectsLabel: "Featured production work",
    projects: [
      {
        name: "JDIH Tabalong",
        desc: "Legal document platform with AI chat — 3,000+ regulations, semantic search, and Flutter apps for iOS & Android.",
        link: "https://jdih.tabalongkab.go.id",
        tags: ["Laravel", "Inertia", "React", "Qdrant", "Redis"],
        featured: true,
      },
      {
        name: "Erzeharmoni",
        desc: "Property company ERP — purchase orders (Rp 37B+ volume), kavling/cluster sales, inventory, supplier & HR management. Lead developer.",
        link: "https://erzeharmoni.com",
        tags: ["Laravel", "Inertia", "React", "MySQL"],
        featured: false,
      },
      {
        name: "e-Office Tabalong",
        desc: "HR & payroll system — led admin/web development for GPS attendance & TPP management. Live since 2018.",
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
        desc: "Multi-tenant village website platform with wildcard SSL across all villages — Laravel CMS, NestJS + TanStack Start API, and the SmartDesa Flutter app.",
        link: "https://desa.tabalongkab.go.id",
        tags: ["Laravel", "NestJS", "TanStack Start", "Flutter", "PostgreSQL", "Redis"],
        featured: false,
      },
      {
        name: "Polygon",
        desc: "Integrated IT service portal for the regency government — tickets, kanban, official travel (SPD), server inventory, uptime monitoring, a WhatsApp chatbot for public outage reports, and an Android app with SSO.",
        link: "https://polygon.tabalongkab.go.id",
        tags: ["NestJS", "Nuxt", "PostgreSQL", "Redis"],
        featured: false,
      },
      {
        name: "Halo Tabalong",
        desc: "Citizen complaint portal for public services — photo + GPS reports with SLA-tracked tickets, spanning 131 villages and 40+ agencies. Integrated with SSO Tabalong.",
        link: "https://halo.tabalongkab.go.id",
        tags: ["NestJS", "Nuxt", "PostgreSQL", "Redis"],
        featured: false,
      },
      {
        name: "Nuxion",
        desc: "This open-source NestJS + Nuxt monorepo starter kit — auth, RBAC, and a users datatable out of the box.",
        link: "https://github.com/hafiznugrahadev/nuxion",
        tags: ["NestJS", "Nuxt", "Bun", "Prisma"],
        featured: false,
      },
    ],
    availability: {
      title: "Available for freelance",
      desc: "Select engagements on weekends (Fri evening – Sun, GMT+8). Response time < 2 hours during the availability window.",
      items: [
        "RAG & semantic search implementation (Qdrant or pgvector)",
        "LLM integration & AI feature development",
        "Laravel + Filament admin panel development",
        "Laravel + Inertia enterprise applications with React or Vue",
        "NestJS API development with enterprise security",
        "Nuxt frontend development — Vue 3, Tailwind, Pinia, TanStack Query",
      ],
    },
    contactLabel: "Contact",
    contactDesc: "The fastest ways to reach me:",
    contact: [
      { label: "GitHub", href: "https://github.com/hafiznugrahadev", icon: "code" },
      { label: "hafiznugraha.dev@gmail.com", href: "mailto:hafiznugraha.dev@gmail.com", icon: "mail" },
    ],
  },

  cta: {
    eyebrow: "Zero config required",
    title: "Stop wiring auth and tables. Start building your product.",
    desc: "A full-stack TypeScript monorepo that scales from prototype to production.",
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
      "Starter kit monorepo NestJS + Nuxt: autentikasi, role-based access, datatable pengguna, dan komponen siap pakai untuk membangun produkmu.",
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
      "Starter kit monorepo NestJS + Nuxt: autentikasi, role-based access, datatable pengguna, dan komponen siap pakai untuk membangun produkmu.",
    ctaInstall: "Install dengan Bun",
    ctaGithub: "Lihat di GitHub",
    checks: [
      "JWT access 15 menit + rotasi refresh 7 hari",
      "Role guard di semua route admin",
      "Docker dev stack sudah termasuk",
    ],
    terminal: {
      title: "turbo — parallel",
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
    eyebrow: "CLI kilat",
    title: "Mulai proyekmu dalam satu perintah",
    desc: "Scaffolder meng-clone kit, mengganti nama sesuai proyekmu, menulis .env dengan JWT secret yang dibuat otomatis, memasang dependencies, dan commit git history yang baru. Bun dari ujung ke ujung.",
    scaffolderLabel: "Scaffolder rekomendasi",
    scaffolderCmd: "bun create nuxion@latest my-app",
    scaffolderNote:
      "Task Turbo · template .env · contracts type-safe · siap auth — semua terkonfigurasi sebelum kamu menulis satu baris kode.",
    copy: "Copy",
    copied: "Tersalin!",
    manual: {
      pill: "Bootstrap manual",
      title: "Lebih suka kerja dari clone?",
      desc: "Stack yang sama, dijalankan manual:",
      checklist: [
        "Bun workspaces + task Turborepo",
        "Satu .env di root untuk kedua app",
        "Seed idempoten dengan role demo",
      ],
      guaranteeTitle: "Jaminan zero drift",
      guaranteeDesc: "Shared types menjaga DTO tetap sinkron di kedua app",
      terminalTitle: "manual-setup.sh",
      copyAll: "Copy semua langkah",
      steps: [
        {
          comment: "# 1. Pasang dependencies (Bun workspaces)",
          lines: [{ cmd: "bun", rest: " install" }],
        },
        {
          comment:
            "# 2. Jadikan milikmu (ganti scope, container, volume, DB)",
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
    eyebrow: "Lengkap dari pabrik",
    title: "Apa isinya",
    desc: "Semua di bawah ini sudah ada di repository sekarang, ter-wire dan berfungsi.",
    typedNote: "Semua module end-to-end typed",
    cards: [
      {
        pill: "Spesifikasi keamanan",
        title: "Auth & RBAC",
        desc: "Login email/password, JWT access berumur pendek, refresh cookie berotasi dengan deteksi reuse, role guard di setiap route admin.",
        specs: ["Access token 15m", "Rotasi refresh 7d", "RBAC guards"],
      },
      {
        pill: "TanStack Query 5",
        title: "Datatable pengguna",
        desc: "Manajemen pengguna dengan pagination, pencarian, dan filter di sisi server lewat API client yang typed. Password tidak pernah keluar dari API.",
        footerLeft: "Pagination + pencarian di server",
        footerRight: "API client typed",
      },
      {
        pill: "30+ komponen M3",
        title: "UI reusable",
        desc: "30+ komponen Material Design 3: button, field, overlay, editor WYSIWYG, serta state empty, loading, dan error yang jujur.",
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
        desc: "Docker Compose menyalakan Postgres, Redis, object storage, dan Mailpit. Satu file env di root menggerakkan kedua app.",
        footerLeft: "Inbox SMTP lokal via Mailpit",
        footerRight: "Plug and play",
      },
      {
        pill: "Pino + Mattermost",
        title: "Logging terstruktur",
        desc: "Log JSON terstruktur ke stdout di produksi, output pretty di dev — plus driver webhook Mattermost opsional yang meneruskan error ke channel kamu, dibuffer agar app tetap jalan walau webhook mati.",
        specs: ["Level-gated, default error", "Fire-and-forget + retry", "Lewati HTTP access log"],
      },
    ],
  },

  stack: {
    eyebrow: "Inti modern",
    title: "Stack-nya",
    desc: "Typed ketat, dependencies ramping yang dipilih demi kecepatan tanpa gesekan framework.",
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
        desc: "Satu .env di root menggerakkan API, web app, dan layanan Docker.",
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
        desc: "Dev paralel, build ter-cache, dan task typecheck bersama di seluruh workspace.",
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
    eyebrow: "Siapa di balik ini",
    title: "Tentang saya",
    bio: [
      `Saya Hafiz Nugraha, fullstack developer yang berbasis di Tabalong, Indonesia. Selama ${YEARS_OF_EXPERIENCE}+ tahun saya membangun aplikasi web produksi untuk pemerintahan dan enterprise — belakangan fokus pada integrasi AI dan infrastruktur self-hosted.`,
      "Saya penulis Nuxion, starter kit open-source ini, dan menerima pekerjaan freelance terpilih di akhir pekan (Jumat malam – Minggu, GMT+8).",
    ],
    focusLabel: "Yang saya kerjakan",
    focus: [
      "RAG & semantic search — Qdrant atau pgvector + embedding Ollama, sesuai use case",
      "Integrasi LLM — Claude API, Gemini, OpenAI untuk fitur natural language",
      "Laravel + Filament — pengembangan admin/CRUD dengan cepat",
      "API NestJS — OAuth2, audit logging, keamanan kelas enterprise",
      "Frontend Nuxt 4 + Vue 3 — stack Nuxion, dengan Tailwind, Pinia, dan TanStack Query",
      "Flutter — aplikasi iOS & Android cross-platform dari satu codebase",
      "Infrastruktur self-hosted — Proxmox, Docker, storage S3-compatible",
    ],
    projectsLabel: "Karya produksi pilihan",
    projects: [
      {
        name: "JDIH Tabalong",
        desc: "Platform dokumen hukum dengan AI chat — 3.000+ regulasi, semantic search, dan aplikasi Flutter untuk iOS & Android.",
        link: "https://jdih.tabalongkab.go.id",
        tags: ["Laravel", "Inertia", "React", "Qdrant", "Redis"],
        featured: true,
      },
      {
        name: "Erzeharmoni",
        desc: "ERP perusahaan properti — purchase order (volume Rp 37 M+), penjualan kavling/cluster, inventori, manajemen supplier & HR. Lead developer.",
        link: "https://erzeharmoni.com",
        tags: ["Laravel", "Inertia", "React", "MySQL"],
        featured: false,
      },
      {
        name: "e-Office Tabalong",
        desc: "Sistem HR & payroll — memimpin pengembangan admin/web untuk absensi GPS & manajemen TPP. Berjalan sejak 2018.",
        link: "https://e-office.tabalongkab.go.id",
        tags: ["Laravel", "MySQL", "Filament"],
        featured: false,
      },
      {
        name: "SIDARA",
        desc: "Platform open data multi-opd yang mengintegrasikan 51 instansi pemerintah, dengan AI berbasis RAG pada pgvector.",
        link: "https://sidara.tabalongkab.go.id",
        tags: ["Laravel", "Inertia", "React", "pgvector", "Redis"],
        featured: false,
      },
      {
        name: "Desa Platform",
        desc: "Platform website desa multi-tenant dengan wildcard SSL di semua desa — CMS Laravel, API NestJS + TanStack Start, dan aplikasi Flutter SmartDesa.",
        link: "https://desa.tabalongkab.go.id",
        tags: ["Laravel", "NestJS", "TanStack Start", "Flutter", "PostgreSQL", "Redis"],
        featured: false,
      },
      {
        name: "Polygon",
        desc: "Portal layanan IT terpadu untuk pemerintahan kabupaten — tiket, kanban, dokumen SPD, inventori server, monitoring uptime, chatbot WhatsApp untuk laporan gangguan, dan aplikasi Android dengan SSO.",
        link: "https://polygon.tabalongkab.go.id",
        tags: ["NestJS", "Nuxt", "PostgreSQL", "Redis"],
        featured: false,
      },
      {
        name: "Halo Tabalong",
        desc: "Portal pengaduan masyarakat untuk layanan publik — laporan foto + GPS dengan tiket terlacak SLA, menjangkau 131 desa dan 40+ dinas. Terintegrasi dengan SSO Tabalong.",
        link: "https://halo.tabalongkab.go.id",
        tags: ["NestJS", "Nuxt", "PostgreSQL", "Redis"],
        featured: false,
      },
      {
        name: "Nuxion",
        desc: "Starter kit open-source monorepo NestJS + Nuxt ini — auth, RBAC, dan datatable pengguna siap pakai.",
        link: "https://github.com/hafiznugrahadev/nuxion",
        tags: ["NestJS", "Nuxt", "Bun", "Prisma"],
        featured: false,
      },
    ],
    availability: {
      title: "Terbuka untuk freelance",
      desc: "Pekerjaan terpilih di akhir pekan (Jumat malam – Minggu, GMT+8). Waktu respons < 2 jam selama jendela ketersediaan.",
      items: [
        "Implementasi RAG & semantic search (Qdrant atau pgvector)",
        "Integrasi LLM & pengembangan fitur AI",
        "Pengembangan admin panel Laravel + Filament",
        "Aplikasi enterprise Laravel + Inertia dengan React atau Vue",
        "API NestJS dengan keamanan enterprise",
        "Pengembangan frontend Nuxt — Vue 3, Tailwind, Pinia, TanStack Query",
      ],
    },
    contactLabel: "Kontak",
    contactDesc: "Cara tercepat menghubungi saya:",
    contact: [
      { label: "GitHub", href: "https://github.com/hafiznugrahadev", icon: "code" },
      { label: "hafiznugraha.dev@gmail.com", href: "mailto:hafiznugraha.dev@gmail.com", icon: "mail" },
    ],
  },

  cta: {
    eyebrow: "Tanpa config",
    title: "Berhenti wiring auth dan tabel. Mulai bangun produkmu.",
    desc: "Monorepo TypeScript full-stack yang scale dari prototype sampai produksi.",
    copyCta: "Copy perintah scaffolder",
    docsCta: "Baca dokumentasi",
    copied: "Tersalin!",
  },

  footer: {
    tagline: "Monorepo full-stack NestJS + Nuxt",
    links: [
      { label: "Repo GitHub", href: "https://github.com/hafiznugrahadev/nuxion" },
      { label: "Releases", href: "https://github.com/hafiznugrahadev/nuxion/releases" },
      { label: "Lisensi MIT", href: "https://github.com/hafiznugrahadev/nuxion/blob/main/LICENSE" },
    ],
    copyright: "© 2026 Nuxion · Open-source di bawah Lisensi MIT.",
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
