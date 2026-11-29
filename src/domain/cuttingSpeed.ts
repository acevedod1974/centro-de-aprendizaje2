export function calculateRpm(cutSpeed: number, diameter: number): number {
  if (!Number.isFinite(cutSpeed) || !Number.isFinite(diameter)) return 0;
  if (cutSpeed <= 0 || diameter <= 0) return 0;
  return Math.round((cutSpeed * 1000) / (Math.PI * diameter));
}

export function calculateFeedPerMinute(feedRate: number, rpm: number): number {
  if (!Number.isFinite(feedRate) || !Number.isFinite(rpm)) return 0;
  if (feedRate <= 0 || rpm <= 0) return 0;
  return Number((feedRate * rpm).toFixed(1));
}

export function validateDiameter(value: number): string | null {
  if (Number.isNaN(value) || value <= 0) {
    return "Valor inválido para el diámetro.";
  }
  if (value > 1000) {
    return "Valor fuera de rango permitido para el diámetro.";
  }
  return null;
}
