export interface ForgingStepInput {
  time: number;
  deformation: number;
  temperature: number;
  force: number;
  simulationSpeed: number;
  tempMin: number;
  tempMax: number;
  resistance: number;
  efficiency: number;
}

export interface ForgingStepOutput {
  time: number;
  deformation: number;
  temperature: number;
}

export function calculateForgingStep(
  input: ForgingStepInput
): ForgingStepOutput {
  const tempSpan = input.tempMax - input.tempMin;
  const safeResistance = input.resistance > 0 ? input.resistance : 1;
  const tempFactor =
    tempSpan > 0
      ? Math.max(0, Math.min(1, (input.temperature - input.tempMin) / tempSpan))
      : 0;

  const effectiveForce =
    (input.force * tempFactor * input.efficiency) / safeResistance;

  return {
    time: input.time + input.simulationSpeed,
    deformation: Math.min(
      Math.max(0, input.deformation + effectiveForce * input.simulationSpeed * 0.01),
      100
    ),
    temperature: Math.max(20, input.temperature - input.simulationSpeed * 2),
  };
}
