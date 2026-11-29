# TODO List — Centro de Aprendizaje

Estado sincronizado con los issues `#7`, `#8` y `#9` (actualizado al cierre de Fase 2).

## ✅ Completado (Fase 1 + Fase 2 completa + Supabase Seed)

- [x] Migración completa a SPA con React Router v7 y datos en Supabase.
- [x] Seguridad: **0 vulnerabilidades** en `npm audit` / Dependabot, validación de variables `VITE_SUPABASE_*`, sanitización de URLs (`src/utils/sanitizeUrl.ts`) y `/auth-test` restringido a `DEV`.
- [x] Estabilidad: `ErrorBoundary` global, corrección de `ForjadoSimulator` (intervalo/memoria/escalas), `SoldaduraQuiz` (porcentaje/timers), `EvaluationSection` (fallback + logro `first-quiz`), `MaterialesCalculator` (expansión térmica), `ProgressTracker`, `ThemeContext` y `ToastContext`.
- [x] Limpieza: eliminación de `StudyPlanner`/`TasksContext`, `recharts`, `brace-expansion`, `audit.json`, `repomix-output.xml` y todos los `console.log`.
- [x] Rendimiento: code-splitting con `React.lazy` + `<Suspense>` en rutas y herramientas, carga dinámica de `jspdf`/`html2canvas`, `chartSetup.ts` y `ProcessDiagrams.tsx` (**-79% en bundle inicial**).
- [x] Arquitectura: `src/domain/` completo (`cuttingSpeed`, `forging`, `gears`, `machining`, `materials`, `quality`) y `src/services/learningService.ts` para todas las calculadoras, simuladores, quiz y recursos.
- [x] CI/CD y calidad: `.github/workflows/ci.yml` (`typecheck` estricto, `lint`, `test`, `build`), **0 errores y 0 warnings**, **10/10 suites / 41/41 tests pasando** (0 stubs).
- [x] Base de datos Supabase: `supabase/schema_and_seed.sql` aplicado y verificado con datos reales y RLS de solo lectura en las **12 tablas**.
- [x] UI: botones de *Acceso Rápido* conectados en `ResourcesSection.tsx`.

---

## 🔥 Próxima prioridad (para retomar mañana — Bloque 2 / Fase 3)

### Pendiente menor de Fase 2 (Issue #7)
- [ ] Filtrar manuales y herramientas por `process_name` en `ProcessSection.tsx` (ahora la tabla `tools` ya incluye `process_name`).

### Fase 3 (Issue #8)
- [ ] Añadir caché ligero en memoria / reintentos en `src/services/learningService.ts` (o evaluar `@tanstack/react-query`).
- [ ] Configurar pruebas E2E con Playwright para flujos críticos.
- [ ] Revisar accesibilidad en formularios de calculadoras (`label`/`htmlFor`, navegación por teclado) para subir Lighthouse Accessibility de 94 → 100.
- [ ] Redactar guía de usuario final.

### Fase 4 — Backlog (Issue #9)
- [ ] Autenticación real y sincronización de progreso/logros en Supabase con RLS.
- [ ] Historial de cálculos recientes, notas por cálculo y links compartibles.
- [ ] Modo experto en calculadoras, internacionalización (i18n) y personalización avanzada de tema.
- [ ] Migración planificada a Tailwind CSS v4.
