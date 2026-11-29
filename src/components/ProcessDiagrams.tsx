import React from "react";

export const PROCESS_DIAGRAMS: Record<string, React.ReactNode> = {
  torneado: (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      aria-label="Diagrama de Torneado"
      role="img"
    >
      <circle
        cx="24"
        cy="24"
        r="18"
        fill="#e5e7eb"
        stroke="#1e293b"
        strokeWidth="2"
      />
      <rect x="20" y="10" width="8" height="28" rx="2" fill="#3b82f6" />
      <rect x="28" y="22" width="10" height="4" rx="2" fill="#f59e42" />
    </svg>
  ),
  fresado: (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      aria-label="Diagrama de Fresado"
      role="img"
    >
      <rect x="8" y="32" width="32" height="8" rx="2" fill="#eab308" />
      <circle cx="24" cy="24" r="10" fill="#3b82f6" />
      <rect x="22" y="10" width="4" height="14" fill="#1e293b" />
    </svg>
  ),
  taladrado: (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      aria-label="Diagrama de Taladrado"
      role="img"
    >
      <rect x="20" y="8" width="8" height="32" rx="4" fill="#6366f1" />
      <circle cx="24" cy="40" r="4" fill="#f59e42" />
    </svg>
  ),
  rectificado: (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      aria-label="Diagrama de Rectificado"
      role="img"
    >
      <rect x="10" y="20" width="28" height="8" rx="4" fill="#a21caf" />
      <circle cx="14" cy="24" r="4" fill="#f59e42" />
      <circle cx="34" cy="24" r="4" fill="#f59e42" />
    </svg>
  ),
  forjado: (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      aria-label="Diagrama de Forjado"
      role="img"
    >
      <rect x="18" y="10" width="12" height="28" rx="4" fill="#2563eb" />
      <rect x="10" y="36" width="28" height="4" fill="#f59e42" />
    </svg>
  ),
  estampado: (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      aria-label="Diagrama de Estampado"
      role="img"
    >
      <rect x="12" y="12" width="24" height="24" rx="4" fill="#22c55e" />
      <rect x="20" y="8" width="8" height="8" fill="#f59e42" />
    </svg>
  ),
  laminado: (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      aria-label="Diagrama de Laminado"
      role="img"
    >
      <rect x="8" y="20" width="32" height="8" rx="4" fill="#f59e42" />
      <rect x="8" y="28" width="32" height="4" fill="#a21caf" />
    </svg>
  ),
  extrusión: (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      aria-label="Diagrama de Extrusión"
      role="img"
    >
      <rect x="10" y="20" width="28" height="8" rx="4" fill="#f59e42" />
      <rect x="36" y="16" width="4" height="16" fill="#2563eb" />
    </svg>
  ),
  soldadura: (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      aria-label="Diagrama de Soldadura"
      role="img"
    >
      <rect x="12" y="28" width="24" height="8" rx="4" fill="#f59e42" />
      <rect x="22" y="12" width="4" height="16" fill="#2563eb" />
      <polygon points="24,8 28,16 20,16" fill="#fbbf24" />
    </svg>
  ),
  remachado: (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      aria-label="Diagrama de Remachado"
      role="img"
    >
      <circle cx="24" cy="24" r="8" fill="#f59e42" />
      <rect x="20" y="8" width="8" height="16" fill="#a21caf" />
    </svg>
  ),
  pegado: (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      aria-label="Diagrama de Adhesivos"
      role="img"
    >
      <rect x="12" y="20" width="24" height="8" rx="4" fill="#22c55e" />
      <rect x="20" y="28" width="8" height="8" fill="#f59e42" />
    </svg>
  ),
  brazing: (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      aria-label="Diagrama de Brazing"
      role="img"
    >
      <rect x="16" y="28" width="16" height="8" rx="4" fill="#f59e42" />
      <ellipse cx="24" cy="24" rx="8" ry="4" fill="#a21caf" />
    </svg>
  ),
  fundicion: (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      aria-label="Diagrama de Fundición"
      role="img"
    >
      <rect x="14" y="28" width="20" height="8" rx="4" fill="#f59e42" />
      <ellipse cx="24" cy="24" rx="10" ry="6" fill="#a21caf" />
    </svg>
  ),
  inyeccion: (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      aria-label="Diagrama de Inyección"
      role="img"
    >
      <rect x="18" y="12" width="12" height="24" rx="4" fill="#6366f1" />
      <rect x="14" y="36" width="20" height="4" fill="#f59e42" />
    </svg>
  ),
  sinterizado: (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      aria-label="Diagrama de Pulvimetalurgia"
      role="img"
    >
      <circle cx="24" cy="24" r="10" fill="#a21caf" />
      <circle cx="24" cy="24" r="6" fill="#f59e42" />
    </svg>
  ),
  moldeo_arena: (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      aria-label="Diagrama de Moldeo en Arena"
      role="img"
    >
      <rect x="10" y="28" width="28" height="8" rx="4" fill="#f59e42" />
      <ellipse cx="24" cy="24" rx="12" ry="6" fill="#a21caf" />
    </svg>
  ),
};
