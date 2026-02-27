# 03 - Frontend UI

## Stack

- Next.js 14 - App Router, Server Components where possible, Client Components where state is needed
- TypeScript - strict mode enabled
- Tailwind CSS - utility-first styling with CSS variables for theming
- shadcn/ui - accessible component primitives built on Radix UI
- lucide-react - icon library

## File Map

```text
src/
|-- app/
|   |-- globals.css              # Tailwind directives + theme variables
|   |-- layout.tsx               # Root layout with LabProvider
|   |-- page.tsx                 # Landing page with SEA <-> EVCONN theme switch
|   |-- login/page.tsx           # Login form (stub)
|   `-- (app)/
|       |-- layout.tsx           # Sidebar shell for internal app pages
|       |-- dashboard/page.tsx
|       |-- labs/sea/page.tsx
|       |-- labs/evconn/page.tsx
|       |-- modules/page.tsx
|       |-- submissions/page.tsx
|       `-- grading/page.tsx
|-- components/
|   |-- ui/                      # shadcn/ui components
|   |-- lab-switcher.tsx         # Dropdown switcher used in app pages
|   `-- nav-sidebar.tsx
|-- context/
|   `-- lab-context.tsx          # Active lab context + localStorage persistence
|-- data/
|   |-- modules.ts
|   `-- landing-content.ts       # SEA/EVCONN landing content source
`-- lib/
    `-- utils.ts
```

## Lab Theming

Theme aktif disimpan di `lab-context.tsx` dan disinkronkan ke `html[data-lab]`.

- `sea` memakai aksen indigo/biru.
- `evconn` memakai aksen emerald/teal.

Token warna lab dipakai oleh utility class berikut di `globals.css`:

- `bg-lab-accent`
- `text-lab-accent`
- `bg-lab-accent-muted`
- `border-lab-accent`

## Landing Page (Root `/`)

Landing page memakai data dari `src/data/landing-content.ts` dan otomatis menyesuaikan:

- Theme visual (background + warna komponen)
- Menu lab
- Hero section
- Section konten utama
- Social links
- Address

Referensi konten:

- SEA: `https://sealab-telu.com`
- EVCONN: `https://bce.telkomuniversity.ac.id/laboratorium/lab-riset/`

## Menambah atau Mengubah Konten Landing

1. Buka `src/data/landing-content.ts`.
2. Ubah objek pada key `sea` atau `evconn`.
3. Jalankan aplikasi dan switch theme dari landing page untuk verifikasi hasil.

## Menambah Page Baru di Internal App

1. Create file `src/app/(app)/your-page/page.tsx`.
2. Tambahkan `"use client"` jika butuh React state.
3. Pakai `useLab()` jika perlu context aktif SEA/EVCONN.
4. Tambahkan route ke `NAV_ITEMS` di `src/components/nav-sidebar.tsx`.

## Menambah Komponen shadcn/ui

Dari folder `frontend/`:

```bash
pnpx shadcn@latest add <component-name>
```

Komponen baru akan ditulis ke `src/components/ui/` sesuai `components.json`.
