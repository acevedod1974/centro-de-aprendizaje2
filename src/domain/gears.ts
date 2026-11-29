export interface GearCalculationInput {
  module: number;
  teethPinion: number;
  teethGear: number;
  faceWidth: number;
  density?: number;
  yieldStrength?: number;
  serviceFactor?: number;
  assumedRPM?: number;
}

export interface GearCalculationResult {
  gearRatio: number;
  pitchDiameterPinion: number;
  pitchDiameterGear: number;
  outsideDiameterPinion: number;
  outsideDiameterGear: number;
  rootDiameterPinion: number;
  rootDiameterGear: number;
  centerDistance: number;
  circularPitch: number;
  lewisFormFactor: number;
  allowableLoad: number | null;
  tangentialVelocity: number;
  weightPinion: number;
  weightGear: number;
}

export interface GearValidationInput {
  module: number;
  teethPinion: number;
  teethGear: number;
  faceWidth: number;
  pressureAngle: number;
  hasMaterial: boolean;
  hasApplication: boolean;
}

export function validateGearInputs(input: GearValidationInput): string | null {
  if (input.module < 0.5 || input.module > 10)
    return "El módulo debe estar entre 0.5 y 10 mm.";
  if (input.teethPinion < 12 || input.teethPinion > 100)
    return "El piñón debe tener entre 12 y 100 dientes.";
  if (input.teethGear < 15 || input.teethGear > 200)
    return "El engranaje debe tener entre 15 y 200 dientes.";
  if (input.faceWidth < 5 || input.faceWidth > 100)
    return "El ancho de cara debe estar entre 5 y 100 mm.";
  if (
    input.pressureAngle !== 14.5 &&
    input.pressureAngle !== 20 &&
    input.pressureAngle !== 25
  )
    return "Ángulo de presión no válido.";
  if (input.teethGear <= input.teethPinion)
    return "El engranaje debe tener más dientes que el piñón.";
  if (!input.hasMaterial) return "Selecciona un material válido.";
  if (!input.hasApplication) return "Selecciona un tipo de aplicación válido.";
  return null;
}

export function calculateGearMetrics(
  input: GearCalculationInput
): GearCalculationResult {
  const safeTeethPinion = input.teethPinion > 0 ? input.teethPinion : 1;
  const assumedRPM = input.assumedRPM ?? 1000;

  const gearRatio = input.teethGear / safeTeethPinion;
  const pitchDiameterPinion = input.module * safeTeethPinion;
  const pitchDiameterGear = input.module * input.teethGear;
  const outsideDiameterPinion = pitchDiameterPinion + 2 * input.module;
  const outsideDiameterGear = pitchDiameterGear + 2 * input.module;
  const rootDiameterPinion = pitchDiameterPinion - 2.5 * input.module;
  const rootDiameterGear = pitchDiameterGear - 2.5 * input.module;
  const centerDistance = (pitchDiameterPinion + pitchDiameterGear) / 2;
  const circularPitch = Math.PI * input.module;
  const lewisFormFactor = 0.154 - 0.912 / safeTeethPinion;

  const validYield =
    typeof input.yieldStrength === "number" && input.yieldStrength > 0;
  const validService =
    typeof input.serviceFactor === "number" && input.serviceFactor > 0;

  const allowableLoad =
    validYield && validService
      ? ((input.yieldStrength as number) *
          input.faceWidth *
          input.module *
          lewisFormFactor) /
        (input.serviceFactor as number)
      : null;

  const tangentialVelocity =
    (Math.PI * pitchDiameterPinion * assumedRPM) / (60 * 1000);

  const volumePinion =
    (Math.PI * Math.pow(outsideDiameterPinion / 2, 2) * input.faceWidth) /
    1_000_000_000;
  const volumeGear =
    (Math.PI * Math.pow(outsideDiameterGear / 2, 2) * input.faceWidth) /
    1_000_000_000;

  const density = input.density ?? 0;
  const weightPinion = volumePinion * density * 1000;
  const weightGear = volumeGear * density * 1000;

  return {
    gearRatio,
    pitchDiameterPinion,
    pitchDiameterGear,
    outsideDiameterPinion,
    outsideDiameterGear,
    rootDiameterPinion,
    rootDiameterGear,
    centerDistance,
    circularPitch,
    lewisFormFactor,
    allowableLoad,
    tangentialVelocity,
    weightPinion,
    weightGear,
  };
}
