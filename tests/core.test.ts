import { test } from "node:test";
import assert from "node:assert/strict";
import { exploreDish, demoInput } from "../src/core.ts";
import { graficoSvg } from "../src/grafico.ts";

test("demo jollof rice for four, heat 3", () => {
  const r = exploreDish(demoInput());
  assert.equal(r.region, "west_africa");
  assert.equal(r.staple, "long_grain_rice");
  assert.equal(r.staple_total_g, 360);
  assert.equal(r.protein_total_g, 480);
  assert.equal(r.cook_min, 55);
  assert.equal(r.heat_score, 6);
  assert.deepEqual(r.warnings, ["smoke_base"]);
});

test("east african entries", () => {
  const doro = exploreDish({ dish: "doro_wat", servings: 2, heat: 4 });
  assert.equal(doro.region, "east_africa");
  assert.equal(doro.staple, "injera");
  assert.equal(doro.cook_min, 90);
  assert.equal(doro.heat_score, 10); // 8 * 1.4 capped
  assert.ok(doro.warnings.includes("ferment"));
  const choma = exploreDish({ dish: "nyama_choma", servings: 6, heat: 2 });
  assert.equal(choma.protein_total_g, 1200);
  assert.equal(choma.heat_score, 1.4);
});

test("west african entries and heat warning", () => {
  const egusi = exploreDish({ dish: "egusi_soup", servings: 4, heat: 5 });
  assert.equal(egusi.staple_total_g, 180);
  assert.ok(egusi.warnings.includes("thickens"));
  assert.ok(egusi.warnings.includes("very_hot"));
  const waakye = exploreDish({ dish: "waakye", servings: 3, heat: 3 });
  assert.equal(waakye.staple, "rice_and_beans");
  assert.equal(waakye.cook_min, 60);
});

test("validation", () => {
  assert.throws(() => exploreDish({ dish: "bobotie", servings: 4, heat: 3 }));
  assert.throws(() => exploreDish({ dish: "pilau", servings: 0, heat: 3 }));
  assert.throws(() => exploreDish({ dish: "pilau", servings: 4, heat: 6 }));
  assert.throws(() => exploreDish({ dish: "pilau", servings: 2.5, heat: 3 }));
});

test("grafico deterministic", () => {
  assert.equal(graficoSvg(), graficoSvg());
  assert.ok(graficoSvg().includes("<svg"));
});
