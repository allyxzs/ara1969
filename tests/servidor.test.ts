import { test } from "node:test";
import assert from "node:assert/strict";
import { criarServidor } from "../src/servidor.ts";

test("health, demo and POST /api/dish", async () => {
  const server = criarServidor(0);
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  const port = typeof addr === "object" && addr ? addr.port : 0;
  try {
    const health = await (await fetch("http://127.0.0.1:" + port + "/api/health")).json() as
      { ok: boolean; agente: string; porta: number };
    assert.deepEqual(health, { ok: true, agente: "ara1969", porta: port });
    const demo = await (await fetch("http://127.0.0.1:" + port + "/api/demo")).json() as
      Record<string, unknown>;
    assert.equal(demo.dish, "jollof_rice");
    const res = await fetch("http://127.0.0.1:" + port + "/api/dish", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({"dish": "doro_wat", "servings": 2, "heat": 4}),
    });
    const body = await res.json() as Record<string, unknown>;
    assert.equal(body.cook_min, 90);
  } finally {
    server.close();
  }
});
