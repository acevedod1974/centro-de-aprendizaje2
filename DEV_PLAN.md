# Plan de Desarrollo: Centro de Aprendizaje

Este documento refleja el estado real del proyecto, la arquitectura vigente y los próximos pasos para retomar el desarrollo. Cada fase está vinculada a los issues de GitHub (`#6`–`#9`).

---

## Arquitectura actual (actualizada)

```text
src/
├── components/           # Vistas y componentes UI (con lazy-loading por ruta y herramienta)
│   ├── ErrorBoundary.tsx # Contención global de errores de render
│   ├── LoadingFallback.tsx
│   ├── ProcessDiagrams.tsx
│   └── tools/            # 8 calculadoras y simuladores interactivos + __tests__/
├── contexts/             # Estado global (Theme, Toast, QuizProgress, Achievements, ActivityLog)
├── domain/               # Lógica matemática pura y validaciones (sin React ni Supabase)
│   ├── cuttingSpeed.ts
│   ├── forging.ts
│   ├── machining.ts
│   ├── quality.ts
│   └── __tests__/domain.test.ts
├── lib/
│   └── chartSetup.ts     # Registro centralizado de módulos Chart.js
├── services/
│   └── learningService.ts # Capa de acceso a Supabase con consultas paralelas
└── utils/
    ├── safeStorage.ts    # Wrapper resiliente y cacheado de localStorage
    └── sanitizeUrl.ts    # Validación de URLs provenientes de BD (anti-XSS)
```

### Scripts y calidad (CI en `.github/workflows/ci.yml`)
- `npm run dev` — servidor de desarrollo Vite
- `npm run typecheck` — verificación estricta TypeScript (`tsc --noEmit`)
- `npm run lint` — análisis estático ESLint (0 errores, 0 warnings)
- `npm test` / `npm run test:coverage` — suite Vitest + Testing Library
- `npm run build` — build optimizado con code-splitting por ruta, herramienta y exportación PDF dinámica

---

## Estado por fases

### Fase 1: MVP — ✅ Completada (Issue #6 cerrado)
- SPA con React Router, navegación, tema claro/oscuro, recursos, herramientas iniciales y pruebas base.

### Fase 2: Estabilización, Arquitectura y Contenido — 🔄 En progreso avanzado (Issue #7)
- [x] 8 herramientas interactivas implementadas en `src/components/tools/`
- [x] Corrección de bugs críticos y altos (`EvaluationSection` fallback/logros, `SoldaduraQuiz` porcentaje/timers, `ForjadoSimulator` intervalo/historial, `ProgressTracker` métricas, `ThemeContext`, `ToastContext`)
- [x] Retiro temporal de `StudyPlanner` y `TasksContext` (código muerto fuera de alcance actual)
- [x] Extracción inicial de `src/domain/`, `src/services/learningService.ts` y `ProcessDiagrams.tsx`
- [x] Pruebas unitarias reales para `src/domain/`, `sanitizeUrl`, `CalidadInspector`, `ForjadoSimulator`, `MecanizadoSimulator`, `VelocidadCorteCalculator` y `ToleranciaCalculator`
- [ ] Extraer lógica de dominio y ampliar tests para `EngranajCalculator`, `MaterialesCalculator` y `SoldaduraQuiz`
- [ ] Corregir en esquema Supabase el filtrado de manuales y herramientas por `process_id` en `ProcessSection`

### Fase 3: Refinamiento, Rendimiento, CI/CD y Despliegue — 🔄 En progreso avanzado (Issue #8)
- [x] Despliegue continuo y deploy previews en Netlify
- [x] Seguridad de dependencias en 0 vulnerabilidades (`npm audit` / Dependabot)
- [x] Code-splitting con `React.lazy` + `<Suspense>` en rutas y herramientas, carga dinámica de `jspdf`/`html2canvas`
- [x] `ErrorBoundary` global y validación de URLs externas (`sanitizeUrl`)
- [x] CI automático en GitHub Actions (`.github/workflows/ci.yml`: `typecheck`, `lint`, `test`, `build`)
- [ ] Pruebas E2E (Playwright) para flujos críticos (navegación, calculadora, quiz)
- [ ] Adoptar `@tanstack/react-query` para caché y reintentos homogéneos contra Supabase
- [ ] Guía de usuario final y pulido de accesibilidad en formularios de calculadoras

### Fase 4: Mejoras Avanzadas — 📋 Backlog (Issue #9)
- [ ] Autenticación real y sincronización de progreso/logros en Supabase con RLS (reemplazando `/auth-test`)
- [ ] Historial de cálculos recientes y notas de usuario por cálculo
- [ ] Modo experto y enlaces compartibles con parámetros de cálculo
- [ ] Internacionalización (i18n) y personalización avanzada de tema
- [ ] Migración planificada de Tailwind CSS v3 → v4

---

## Cómo retomar el desarrollo

1. Sincronizar `main`: `git pull` e instalar dependencias con `npm ci`.
2. Configurar `.env` con `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY`.
3. Verificar línea base antes de cambiar código:
   ```bash
   npm run typecheck && npm run lint && npm test && npm run build
   ```
4. Siguiente bloque recomendado: extraer `EngranajCalculator` y `MaterialesCalculator` a `src/domain/` + `src/services/learningService.ts` y añadir sus tests unitarios, luego continuar con Playwright E2E y `@tanstack/react-query` (Issue `#8`).
