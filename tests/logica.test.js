import { readFileSync } from "node:fs";
import { runInThisContext } from "node:vm";
import test from "node:test";
import assert from "node:assert/strict";
import { crearGenerador, categorias } from "../generacion.js";
import { crearHistorial, LIMITE_HISTORIAL } from "../historial.js";
import { copiarTexto } from "../portapapeles.js";
import { gramaticaIncidencias } from "../gramatica.js";

// La distribución original es un script clásico, no un módulo de Node.
globalThis.Aventura = runInThisContext(readFileSync(new URL("../aventura.js", import.meta.url), "utf8") + "\nAventura;");

test("todas las referencias de la gramática existen", () => {
  for (const opciones of Object.values(gramaticaIncidencias)) {
    assert.ok(opciones.length);
    for (const opcion of opciones) {
      for (const [, regla] of opcion.matchAll(/<(\w+)>/g)) {
        assert.ok(Object.hasOwn(gramaticaIncidencias, regla), regla);
      }
    }
  }
});

test("400 expansiones válidas de Aventura.js en las cuatro opciones", () => {
  const generar = crearGenerador();
  const etiquetas = { hardware: "Hardware", red: "Red", software: "Software" };
  for (const categoria of Object.keys(categorias)) {
    for (let i = 0; i < 100; i++) {
      const t = generar(categoria);
      assert.match(t.texto, /^\[(BAJA|MEDIA|ALTA|CRÍTICA)\] \[(Hardware|Red|Software)\] /);
      assert.doesNotMatch(t.texto, /<\w+>|#\w+#/);
      assert.match(t.texto, /informa: .*Nota técnica:/);
      if (categoria !== "todas") assert.equal(t.categoria, etiquetas[categoria]);
    }
  }
  assert.throws(() => generar("invalida"), RangeError);
  assert.throws(() => generar("constructor"), RangeError);
});

test("historial: límite, orden, aislamiento de la lista y limpieza", () => {
  const historial = crearHistorial();
  assert.equal(historial.listar().length, 0);
  for (let i = 0; i < 7; i++) historial.agregar({ texto: String(i) });
  assert.equal(historial.listar().length, LIMITE_HISTORIAL);
  assert.deepEqual(historial.listar().map(t => t.texto), ["6", "5", "4", "3", "2"]);
  historial.listar().pop();
  assert.equal(historial.listar().length, 5);
  historial.limpiar();
  assert.deepEqual(historial.listar(), []);
  historial.agregar({ texto: "nuevo" });
  assert.deepEqual(historial.listar(), [{ texto: "nuevo" }]);
});

test("portapapeles: copia exacta, API ausente y permiso denegado", async () => {
  let escrito = null;
  await copiarTexto("Ticket de prueba", { async writeText(texto) { escrito = texto; } });
  assert.equal(escrito, "Ticket de prueba");
  await assert.rejects(() => copiarTexto("x", null));
  await assert.rejects(() => copiarTexto("x", { async writeText() { throw new Error("Denegado"); } }), /Denegado/);
});
