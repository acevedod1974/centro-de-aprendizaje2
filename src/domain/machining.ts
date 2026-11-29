export interface MachiningStepInput {
  spindleSpeed: number;
  feedRate: number;
  depthOfCut: number;
  materialHardness: number;
  toolDurability: number;
}

export interface MachiningStepDelta {
  mrr: number;
  wearRate: number;
}

export function calculateMachiningDelta(
  input: MachiningStepInput
): MachiningStepDelta {
  const mrr = Math.max(
    0,
    (input.spindleSpeed * input.feedRate * input.depthOfCut) / 600000
  );
  const safeDurability = input.toolDurability > 0 ? input.toolDurability : 1;
  const wearRate = Math.max(
    0,
    ((input.spindleSpeed / 10000) * input.materialHardness) / safeDurability
  );

  return { mrr, wearRate };
}
