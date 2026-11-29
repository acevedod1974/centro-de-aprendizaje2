export interface RangeTolerance {
  nominal: number;
  upper: number;
  lower: number;
  max?: undefined;
}

export interface MaxTolerance {
  max: number;
  nominal?: undefined;
  upper?: undefined;
  lower?: undefined;
}

export type Tolerance = RangeTolerance | MaxTolerance;

export function checkTolerance(
  measurement: number,
  tolerance: Tolerance
): boolean {
  if (!Number.isFinite(measurement)) return false;
  if (typeof tolerance.max === "number") {
    return measurement <= tolerance.max;
  }
  const upperLimit = tolerance.nominal + tolerance.upper;
  const lowerLimit = tolerance.nominal + tolerance.lower;
  return measurement >= lowerLimit && measurement <= upperLimit;
}
