# Plan de Desarrollo: Centro de Aprendizaje

Este documento refleja el estado real del proyecto, la arquitectura vigente y el punto exacto para retomar el desarrollo. Cada fase está vinculada a los issues de GitHub (`#6`–`#9`).

---

## Arquitectura actual

```text
src/
├── components/           # Vistas y componentes UI (lazy-loading por ruta y herramienta)
│   ├── ErrorBoundary.tsx # Contención global de errores de render
│   ├── LoadingFallback.tsx
│   ├── ProcessDiagrams.tsx
│   └── tools/            # 8 calculadoras y simuladores interactivos + __tests__/
├── contexts/             # Estado global (Theme, Toast, QuizProgress, Achievements, ActivityLog)
├── domain/               # Lógica matemática pura y validaciones (sin React ni Supabase)
│   ├── cuttingSpeed.ts
│   ├── forging.ts
│   ├── gears.ts
│   ├── machining.ts
│   ├── materials.ts
│   ├── quality.ts
│   └── __tests__/domain.test.ts
├── lib/
│   └── chartSetup.ts     # Registro centralizado de módulos Chart.js
├── services/
│   └── learningService.ts # Capa única de acceso a Supabase con consultas paralelas
└── utils/
    ├── safeStorage.ts    # Wrapper resiliente y cacheado de localStorage
    └── sanitizeUrl.ts    # Validación de URLs provenientes de BD (anti-XSS)
supabase/
└── schema_and_seed.sql   # Esquema idempotente de las 12 tablas + RLS solo lectura + seed
```

### Línea base verificada (100% verde)
- **Seguridad:** `0 vulnerabilidades` en `npm audit` y GitHub Dependabot.
- **TypeScript (`npm run typecheck`):** `0 errores` (modo estricto sobre `tsconfig.app.json` + `tsconfig.node.json`).
- **ESLint (`npm run lint`):** `0 errores, 0 warnings`, `0 console.log` en `src/`.
- **Vitest (`npm test`):** **10/10 archivos, 41/41 tests pasando** con mocks deterministas.
- **Build (`npm run build`):** bundle inicial reducido **-79%** (de `1.452 kB` a `303 kB` / `100.8 kB` gzip), sin warnings de chunks grandes.
- **Supabase:** 12 tablas creadas, protegidas con RLS de solo lectura (`SELECT` para `anon`/`authenticated`) y pobladas con datos reales usando `supabase/schema_and_seed.sql` (compatible con `SUPABASE_PUBLISHABLE_KEY` en `VITE_SUPABASE_ANON_KEY`).

---

## Estado por fases

### Fase 1: MVP — ✅ Completada (Issue #6 cerrado)
- SPA con React Router, navegación, tema claro/oscuro, recursos, herramientas iniciales y pruebas base.

### Fase 2: Estabilización, Arquitectura y Contenido — ✅ Completada (Issue #7 listo para cierre tras ajuste opcional de `ProcessSection`)
- [x] 8 herramientas interactivas completas y conectadas a Supabase
- [x] Corrección de bugs críticos y altos (`EvaluationSection` fallback/logros, `SoldaduraQuiz` porcentaje/timers, `ForjadoSimulator` intervalo/historial/escalas Chart.js, `MaterialesCalculator` expansión térmica por material, `ProgressTracker` métricas, `ThemeContext`, `ToastContext`)
- [x] Retiro de `StudyPlanner` y `TasksContext` (código muerto)
- [x] Capa `src/domain/` completa (`cuttingSpeed`, `forging`, `gears`, `machining`, `materials`, `quality`), `src/services/learningService.ts` y `ProcessDiagrams.tsx`
- [x] 41 pruebas unitarias y de integración reales (0 stubs restantes)
- [x] Botones de *Acceso Rápido* conectados en `ResourcesSection.tsx`
- [x] Script idempotente `supabase/schema_and_seed.sql` aplicado y verificado en las 12 tablas
- [ ] *(Opcional)* Filtrar manuales y herramientas por `process_name` en `ProcessSection.tsx`

### Fase 3: Refinamiento, Rendimiento, CI/CD y Despliegue — 🔄 Siguiente bloque (Issue #8)
- [x] Despliegue continuo y deploy previews en Netlify
- [x] Seguridad de dependencias en 0 vulnerabilidades (`npm audit` / Dependabot)
- [x] Code-splitting con `React.lazy` + `<Suspense>`, carga dinámica de `jspdf`/`html2canvas`
- [x] `ErrorBoundary` global y validación de URLs externas (`sanitizeUrl`)
- [x] CI automático en GitHub Actions (`.github/workflows/ci.yml`)
- [ ] **Próximo:** Caché en memoria / reintentos en `src/services/learningService.ts` (o `@tanstack/react-query`)
- [ ] **Próximo:** Pruebas E2E con Playwright para flujos críticos (navegación, calculadora, calidad, evaluación)
- [ ] **Próximo:** Pulido de accesibilidad en formularios de calculadoras y guía de usuario final

### Fase 4: Mejoras Avanzadas — 📋 Backlog (Issue #9)
- [ ] Autenticación real y sincronización de progreso/logros en Supabase con RLS (reemplazando `/auth-test`)
- [ ] Historial de cálculos recientes y notas de usuario por cálculo
- [ ] Modo experto y enlaces compartibles con parámetros de cálculo
- [ ] Internacionalización (i18n) y personalización avanzada de tema
- [ ] Migración planificada de Tailwind CSS v3 → v4

---

## Cómo retomar mañana (modo local sin abrir PR)

1. Sincronizar `main`: `git pull` y confirmar que `.env` tiene `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` (tu `SUPABASE_PUBLISHABLE_KEY`).
2. Confirmar que en **Netlify → Environment variables** están configuradas las mismas variables de Supabase para producción.
3. Arrancar **Bloque 2 (Fase 3)**:
   - Caché/deduplicación en `src/services/learningService.ts`
   - Suite E2E con Playwright
   - Accesibilidad de formularios y guía de usuario
