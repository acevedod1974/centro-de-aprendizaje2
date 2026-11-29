# TODO List — Centro de Aprendizaje

Estado sincronizado con los issues `#7`, `#8` y `#9`.

## ✅ Completado (Fase 1 + Fase 2A + Fase 2B)

- [x] Migración completa a SPA con React Router v7 y datos en Supabase.
- [x] Seguridad: **0 vulnerabilidades** en `npm audit` / Dependabot, validación de variables `VITE_SUPABASE_*`, sanitización de URLs (`src/utils/sanitizeUrl.ts`) y `/auth-test` restringido a `DEV`.
- [x] Estabilidad: `ErrorBoundary` global, corrección de `ForjadoSimulator` (intervalo/memoria), `SoldaduraQuiz` (porcentaje/timers), `EvaluationSection` (fallback + logro `first-quiz`), `ProgressTracker`, `ThemeContext` y `ToastContext`.
- [x] Limpieza: eliminación de `StudyPlanner`/`TasksContext` (código muerto), `recharts`, `brace-expansion`, `audit.json`, `repomix-output.xml` y `console.log` de depuración.
- [x] Rendimiento: code-splitting con `React.lazy` + `<Suspense>` en rutas y herramientas, carga dinámica de `jspdf`/`html2canvas`, registro centralizado de Chart.js (`src/lib/chartSetup.ts`) y extracción de `ProcessDiagrams.tsx`.
- [x] Arquitectura: creación de `src/domain/` (`cuttingSpeed`, `forging`, `machining`, `quality`) y `src/services/learningService.ts`.
- [x] CI/CD y calidad: `.github/workflows/ci.yml` (`typecheck`, `lint`, `test`, `build`), 0 errores y 0 warnings en ESLint, tests unitarios de dominio y tests de componentes con mocks deterministas.

---

## 🔥 Próxima prioridad (para retomar desarrollo)

### Fase 2 restante (Issue #7)
- [x] Extraer lógica matemática de `EngranajCalculator.tsx` y `MaterialesCalculator.tsx` a `src/domain/` (`gears.ts`, `materials.ts`) y sus consultas (junto a `SoldaduraQuiz.tsx`) a `src/services/learningService.ts`.
- [x] Reemplazar los 3 stubs de test restantes (`EngranajCalculator.test.tsx`, `MaterialesCalculator.test.tsx`, `SoldaduraQuiz.test.tsx`) por pruebas con mocks de servicio.
- [x] Conectar los 3 botones de "Acceso Rápido" en `ResourcesSection.tsx` a los filtros del catálogo.
- [ ] Filtrar manuales y herramientas por `process_id` / `process_name` en `ProcessSection.tsx` (requiere columna en Supabase).

### Fase 3 restante (Issue #8)
- [ ] Configurar pruebas E2E con Playwright para flujos críticos.
- [ ] Evaluar `@tanstack/react-query` para caché, deduplicación y reintentos en `src/services/`.
- [ ] Revisar accesibilidad en formularios de calculadoras (`label`/`htmlFor`, navegación por teclado).
- [ ] Redactar guía de usuario final.

### Fase 4 — Backlog (Issue #9)
- [ ] Autenticación real y sincronización de progreso/logros en Supabase con RLS.
- [ ] Historial de cálculos recientes, notas por cálculo y links compartibles.
- [ ] Modo experto en calculadoras, internacionalización (i18n) y personalización avanzada de tema.
- [ ] Migración planificada a Tailwind CSS v4.
