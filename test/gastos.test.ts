import test from "node:test";
import assert from "node:assert/strict";
import { desplazarMes, nombreMes, totalDelMes, totalesPorCategoria, totalesPorMes, ultimosMeses, validarMonto, type Gasto } from "../src/gastos.ts";
import { GASTOS_INICIALES } from "../src/datos.ts";

const g = (id: number, monto: number, categoria: string, fecha: string): Gasto => ({ id, monto, categoria, fecha });

test("totalDelMes suma solo los gastos de ese mes", () => {
  const lista = [g(1, 100, "comida", "2026-11-02"), g(2, 50, "ocio", "2026-11-20"), g(3, 999, "renta", "2026-10-31")];
  assert.equal(totalDelMes(lista, "2026-11"), 150);
  assert.equal(totalDelMes(lista, "2026-09"), 0);
});
test("totalesPorCategoria calcula total y porcentaje, ordenados de mayor a menor", () => {
  const lista = [g(1, 300, "comida", "2026-11-02"), g(2, 100, "ocio", "2026-11-03"), g(3, 100, "comida", "2026-11-04")];
  const r = totalesPorCategoria(lista, "2026-11");
  assert.deepEqual(r.map((x) => [x.categoria.id, x.total]), [["comida", 400], ["ocio", 100]]);
  assert.equal(r[0].porcentaje, 80);
  assert.equal(r.reduce((s, x) => s + x.porcentaje, 0), 100);
});
test("un mes sin gastos no genera categorías ni divide entre cero", () => {
  assert.deepEqual(totalesPorCategoria([], "2026-11"), []);
});
test("desplazarMes cruza el cambio de año en los dos sentidos", () => {
  assert.equal(desplazarMes("2026-01", -1), "2025-12");
  assert.equal(desplazarMes("2026-12", 1), "2027-01");
  assert.equal(desplazarMes("2026-11", 0), "2026-11");
});
test("ultimosMeses devuelve los n meses en orden cronológico", () => {
  assert.deepEqual(ultimosMeses("2026-02", 4), ["2025-11", "2025-12", "2026-01", "2026-02"]);
});
test("totalesPorMes coincide con los datos de ejemplo", () => {
  const r = totalesPorMes(GASTOS_INICIALES, ultimosMeses("2026-11", 6));
  assert.equal(r.length, 6);
  assert.equal(r[5].total, 6500 + 2750 + 980 + 1350 + 620);
});
test("nombreMes formatea el mes en español", () => { assert.equal(nombreMes("2026-11"), "Noviembre 2026"); });
test("validarMonto acepta coma decimal y rechaza datos inválidos", () => {
  assert.equal(validarMonto("125,5"), 125.5);
  assert.throws(() => validarMonto(""), /monto numérico/);
  assert.throws(() => validarMonto("abc"), /monto numérico/);
  assert.throws(() => validarMonto("-5"), /mayor a 0/);
  assert.throws(() => validarMonto("0"), /mayor a 0/);
  assert.throws(() => validarMonto("99999999"), /demasiado grande/);
});
