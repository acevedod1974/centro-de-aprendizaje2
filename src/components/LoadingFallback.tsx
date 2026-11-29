import React from "react";

interface LoadingFallbackProps {
  label?: string;
}

const LoadingFallback: React.FC<LoadingFallbackProps> = ({
  label = "Cargando...",
}) => (
  <div
    className="flex flex-col items-center justify-center py-24"
    role="status"
    aria-live="polite"
  >
    <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600 mb-3" />
    <span className="text-base text-gray-600 dark:text-gray-300">{label}</span>
  </div>
);

export default LoadingFallback;
