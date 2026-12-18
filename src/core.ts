// African Cuisine Explorer core: West and East African dishes and ingredients.
export interface DishInput { dish: string; servings: number; heat: number }
export interface DishResult {
  dish: string; region: string; staple: string; servings: number;
  staple_total_g: number; protein_total_g: number; cook_min: number;
  heat_score: number; warnings: string[];
}

interface DishSpec {
  region: string; staple: string; staplePerServing: number;
  proteinPerServing: number; cookMin: number; heatBase: number; warning: string;
}

const DISHES: Record<string, DishSpec> = {
  jollof_rice: { region: "west_africa", staple: "long_grain_rice",
    staplePerServing: 90, proteinPerServing: 120, cookMin: 55, heatBase: 6,
    warning: "smoke_base" },
  egusi_soup: { region: "west_africa", staple: "egusi_seeds",
    staplePerServing: 45, proteinPerServing: 130, cookMin: 45, heatBase: 5,
    warning: "thickens" },
  waakye: { region: "west_africa", staple: "rice_and_beans",
    staplePerServing: 100, proteinPerServing: 90, cookMin: 60, heatBase: 4,
    warning: "sorghum_leaves" },
  thieboudienne: { region: "west_africa", staple: "broken_rice",
    staplePerServing: 95, proteinPerServing: 140, cookMin: 70, heatBase: 5,
    warning: "crust" },
  doro_wat: { region: "east_africa", staple: "injera",
    staplePerServing: 120, proteinPerServing: 150, cookMin: 90, heatBase: 8,
    warning: "ferment" },
  nyama_choma: { region: "east_africa", staple: "ugali",
    staplePerServing: 110, proteinPerServing: 200, cookMin: 40, heatBase: 2,
    warning: "charcoal" },
  pilau: { region: "east_africa", staple: "basmati_rice",
    staplePerServing: 90, proteinPerServing: 110, cookMin: 45, heatBase: 3,
    warning: "whole_spices" },
  matoke: { region: "east_africa", staple: "green_banana",
    staplePerServing: 180, proteinPerServing: 100, cookMin: 50, heatBase: 2,
    warning: "steam_leaves" },
};

const HEAT_FACTOR = [0.4, 0.7, 1, 1.4, 1.9];

export function demoInput(): DishInput {
  return { dish: "jollof_rice", servings: 4, heat: 3 };
}

const round1 = (v: number): number => Math.round(v * 10) / 10;

export function exploreDish(input: DishInput): DishResult {
  const spec = DISHES[input.dish];
  if (!spec) throw new Error("unknown dish: " + input.dish);
  if (!Number.isInteger(input.servings) || input.servings < 1 || input.servings > 100)
    throw new Error("servings must be an integer in [1, 100]");
  if (!Number.isInteger(input.heat) || input.heat < 1 || input.heat > 5)
    throw new Error("heat must be an integer in [1, 5]");
  const warnings: string[] = [spec.warning];
  if (input.heat >= 5) warnings.push("very_hot");
  return {
    dish: input.dish, region: spec.region, staple: spec.staple,
    servings: input.servings,
    staple_total_g: spec.staplePerServing * input.servings,
    protein_total_g: spec.proteinPerServing * input.servings,
    cook_min: spec.cookMin,
    heat_score: round1(Math.min(10, spec.heatBase * HEAT_FACTOR[input.heat - 1])),
    warnings,
  };
}
