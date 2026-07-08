# TRAMARSA LMS — Plataforma de Capacitación Corporativa

> **Estado del proyecto:** Fase 1 completada — Arquitectura base.
> Este README se irá completando en la fase de Documentación (Fase 16).

## Stack tecnológico

| Capa | Tecnología |
|---|---|
| Framework | Next.js 15 (App Router) + React 19 + TypeScript |
| Estilos | TailwindCSS + shadcn/ui (estilo "new-york") + Framer Motion |
| Formularios / validación | React Hook Form + Zod |
| Estado cliente | Zustand |
| Tablas | TanStack Table |
| Gráficos | Recharts |
| Backend | Next.js Server Actions + Route Handlers |
| ORM / DB | Prisma + PostgreSQL |
| Auth | NextAuth v5 (credenciales + Azure AD) + JWT + bcrypt |
| Storage | S3 compatible (MinIO en desarrollo / AWS S3 en producción) |
| Email | Resend + React Email |
| PDF / QR | pdf-lib + qrcode (certificados) |
| Excel | ExcelJS (reportes exportables) |

## Estructura de carpetas

```
tramarsa-lms/
├── prisma/
│   ├── schema.prisma        # Fase 2
│   ├── migrations/
│   └── seed/                # datos de prueba (usuarios, roles, cursos demo)
├── public/
│   ├── images/
│   └── icons/
├── src/
│   ├── app/                          # App Router de Next.js
│   │   ├── (public)/                 # rutas públicas: login, verificar-certificado
│   │   ├── (employee)/                # rutas protegidas rol EMPLOYEE
│   │   ├── (admin)/                   # rutas protegidas rol ADMIN
│   │   ├── api/                      # route handlers (webhooks, uploads, etc.)
│   │   └── globals.css
│   │
│   ├── components/
│   │   ├── ui/                       # componentes shadcn/ui (Button, Input, Card...)
│   │   ├── layout/                   # Sidebar, Navbar, Shell admin/empleado
│   │   └── shared/                   # componentes reutilizables entre módulos
│   │
│   ├── modules/                      # arquitectura modular (feature-based)
│   │   ├── auth/
│   │   ├── users/
│   │   ├── trainings/
│   │   ├── groups/
│   │   ├── certificates/
│   │   ├── reports/
│   │   ├── surveys/
│   │   ├── notifications/
│   │   ├── announcements/
│   │   └── audit/
│   │       ├── components/           # UI específica del módulo
│   │       ├── services/             # acceso a datos (repository pattern) + server actions
│   │       ├── schemas/              # esquemas Zod de validación
│   │       └── types/                # tipos TypeScript del módulo
│   │
│   ├── hooks/                        # hooks compartidos (useDebounce, usePagination...)
│   ├── lib/                          # utils.ts, prisma.ts, auth.ts, s3.ts, pdf.ts...
│   ├── middleware/                   # lógica de protección de rutas por rol
│   ├── emails/                       # templates React Email
│   ├── types/                        # tipos globales (next-auth.d.ts, etc.)
│   └── utils/                        # funciones puras (formatDate, formatBytes...)
│
├── docker-compose.yml                # app + postgres + minio
├── Dockerfile                        # build multi-stage (standalone output)
├── .env.example
├── components.json                   # config shadcn/ui
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## Principios de arquitectura

- **Arquitectura modular por feature** (`src/modules/*`): cada módulo de negocio
  (usuarios, capacitaciones, certificados, etc.) es autocontenido: su propia UI,
  sus propios server actions/servicios, sus esquemas Zod y sus tipos. Esto evita
  el acoplamiento típico de organizar por tipo de archivo.
- **Repository pattern** en `services/`: cada módulo expone funciones de acceso a
  datos (`getUsers`, `createTraining`, etc.) que encapsulan las queries de Prisma.
  Los Server Actions y Route Handlers consumen estos servicios, nunca acceden a
  Prisma directamente. Esto facilita testear y, si algún día se cambia de ORM,
  el cambio queda aislado.
- **Separación por rol vía route groups**: `(admin)` y `(employee)` son *route
  groups* de Next.js — cada uno con su propio layout (sidebar/navbar) y protegido
  por middleware según el rol del usuario autenticado.
- **Validación centralizada con Zod**: los esquemas se definen una vez en
  `schemas/` de cada módulo y se reutilizan tanto en el formulario (React Hook
  Form + `zodResolver`) como en el Server Action (revalidación en servidor).
- **Tipado de extremo a extremo**: los tipos de Prisma se reexportan y extienden
  en `types/` de cada módulo para no filtrar detalles del ORM a la UI.

## Roles y control de acceso

| Rol | Descripción |
|---|---|
| `ADMIN` | Acceso total al panel administrador: usuarios, capacitaciones, reportes, configuración, auditoría. |
| `EMPLOYEE` | Acceso a su propio dashboard: capacitaciones asignadas, historial, certificados, encuestas, perfil. |

La protección de rutas se implementa en `src/middleware.ts` (Fase 3), que lee la
sesión de NextAuth y redirige según el rol antes de que la página se renderice.

## Próximas fases

| Fase | Contenido |
|---|---|
| 2 | Esquema Prisma completo (modelos y relaciones) |
| 3 | Autenticación (NextAuth, roles, middleware) |
| 4 | Layout (Sidebar, Navbar, shells admin/empleado) |
| 5 | Componentes UI base (shadcn) |
| 6 | Pantallas (login, dashboards, listados) |
| 7 | Backend (Server Actions + Route Handlers) |
| 8–16 | Dashboards, CRUDs, reportes, encuestas, certificados, testing, deploy |

## Instalación (referencia rápida — se detalla en la Fase 16)

```bash
cp .env.example .env
docker compose up -d db minio
npm install
npm run prisma:migrate
npm run prisma:seed
npm run dev
```

---
© 2026 TRAMARSA. Proyecto interno — Plataforma de Capacitación.
