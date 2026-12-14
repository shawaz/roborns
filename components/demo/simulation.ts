/** Illustrative only. These numbers are a toy model, not a plant. */

export type SimInput = {
  /** 0–100 relative index */
  load: number;
  day: boolean;
};

export type SimReading = {
  load: number;
  inletC: number;
  outletC: number;
  flowIndex: number;
  freshIndex: number;
  brineIndex: number;
};

export function illustrate(input: SimInput, tick: number): SimReading {
  const wobble = Math.sin(tick / 2.2) * 0.35;
  const inletC = (input.day ? 29 : 25) + wobble * 0.15;
  const outletC = inletC + input.load * 0.12 + wobble;
  const flowIndex = 12 + input.load * 0.88 + wobble;
  const freshIndex = Math.max(0, input.load * 0.45 + wobble * 0.2);
  const brineIndex = freshIndex * 1.35;
  return {
    load: input.load,
    inletC,
    outletC,
    flowIndex,
    freshIndex,
    brineIndex,
  };
}

export const PARTS = {
  intake: {
    title: "Seawater intake",
    body: "Cold seawater would be drawn in from the coast. The blue particles are that water in this drawing.",
  },
  pump: {
    title: "Pump house",
    body: "Pumps would send seawater toward the halls. Nothing here is a sized pump.",
  },
  halls: {
    title: "GPU halls",
    body: "Colocation: the customer’s GPUs would sit here. Seawater cooling passes through the halls. GPU access itself is only on request, through a partner.",
  },
  exchanger: {
    title: "Heat exchanger",
    body: "Warm water leaves the halls and gives heat to the distillation side. The amber particles are that warm return.",
  },
  ltmed: {
    title: "LT-MED",
    body: "Low-temperature multi-effect distillation, a later phase. Fresh water is the pale stream. This is not a plant.",
  },
  fresh: {
    title: "Fresh water",
    body: "The pale green stream is fresh water leaving distillation, in this picture only.",
  },
  mineral: {
    title: "Mineral recovery",
    body: "Brine, shown in gold, would go to a later lab for salts. That lab is not built.",
  },
} as const;

export type PartId = keyof typeof PARTS;
