export interface MaterialProperties {
  id: string;
  density?: number;
  ultimate_strength?: number;
  cost?: number;
}

const EXPANSION_COEFFS: Record<string, number> = {
  "acero-1045": 11.7e-6,
  "acero-304": 17.3e-6,
  "aluminio-6061": 23.6e-6,
  "titanio-gr2": 8.6e-6,
  "cobre-c101": 16.5e-6,
  "magnesio-az31": 26.0e-6,
};

export function calculateMaterialWeight(
  volumeCm3: number,
  density?: number
): number {
  if (!Number.isFinite(volumeCm3) || volumeCm3 <= 0) return 0;
  const safeDensity = typeof density === "number" && density > 0 ? density : 0;
  return (volumeCm3 * safeDensity) / 1000; // kg
}

export function calculateMaterialCost(
  volumeCm3: number,
  material: MaterialProperties
): number {
  const weight = calculateMaterialWeight(volumeCm3, material.density);
  const safeCost =
    typeof material.cost === "number" && material.cost > 0 ? material.cost : 0;
  return weight * safeCost;
}

export function getStrengthToWeightRatio(material: MaterialProperties): number {
  const strength = material.ultimate_strength ?? 0;
  const safeDensity =
    typeof material.density === "number" && material.density > 0
      ? material.density
      : 1;
  return strength / safeDensity;
}

export function getCostEffectiveness(material: MaterialProperties): number {
  const strength = material.ultimate_strength ?? 0;
  const safeCost =
    typeof material.cost === "number" && material.cost > 0 ? material.cost : 1;
  return strength / safeCost;
}

export function getThermalExpansion(
  material: Pick<MaterialProperties, "id">,
  deltaT: number
): number {
  if (!Number.isFinite(deltaT)) return 0;
  const coeff = EXPANSION_COEFFS[material.id] ?? 12e-6;
  return coeff * deltaT * 1000; // mm/m
}
