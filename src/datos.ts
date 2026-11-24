import type { Gasto } from "./gastos.ts";

/** Gastos de ejemplo de seis meses (jun-nov 2026) para que el dashboard tenga datos desde el inicio. */
export const GASTOS_INICIALES: Gasto[] = [
  { id: 1, monto: 6500, categoria: "renta", fecha: "2026-06-01" }, { id: 2, monto: 2100, categoria: "comida", fecha: "2026-06-10" },
  { id: 3, monto: 800, categoria: "transporte", fecha: "2026-06-12" }, { id: 4, monto: 650, categoria: "ocio", fecha: "2026-06-20" },
  { id: 5, monto: 6500, categoria: "renta", fecha: "2026-07-01" }, { id: 6, monto: 2400, categoria: "comida", fecha: "2026-07-09" },
  { id: 7, monto: 950, categoria: "transporte", fecha: "2026-07-15" }, { id: 8, monto: 1200, categoria: "ocio", fecha: "2026-07-22" },
  { id: 9, monto: 450, categoria: "salud", fecha: "2026-07-25" },
  { id: 10, monto: 6500, categoria: "renta", fecha: "2026-08-01" }, { id: 11, monto: 2250, categoria: "comida", fecha: "2026-08-11" },
  { id: 12, monto: 700, categoria: "transporte", fecha: "2026-08-14" }, { id: 13, monto: 300, categoria: "ocio", fecha: "2026-08-19" },
  { id: 14, monto: 6500, categoria: "renta", fecha: "2026-09-01" }, { id: 15, monto: 2600, categoria: "comida", fecha: "2026-09-08" },
  { id: 16, monto: 880, categoria: "transporte", fecha: "2026-09-13" }, { id: 17, monto: 1500, categoria: "ocio", fecha: "2026-09-21" },
  { id: 18, monto: 1100, categoria: "salud", fecha: "2026-09-27" },
  { id: 19, monto: 6500, categoria: "renta", fecha: "2026-10-01" }, { id: 20, monto: 2300, categoria: "comida", fecha: "2026-10-10" },
  { id: 21, monto: 1050, categoria: "transporte", fecha: "2026-10-16" }, { id: 22, monto: 900, categoria: "ocio", fecha: "2026-10-23" },
  { id: 23, monto: 6500, categoria: "renta", fecha: "2026-11-01" }, { id: 24, monto: 2750, categoria: "comida", fecha: "2026-11-07" },
  { id: 25, monto: 980, categoria: "transporte", fecha: "2026-11-12" }, { id: 26, monto: 1350, categoria: "ocio", fecha: "2026-11-15" },
  { id: 27, monto: 620, categoria: "salud", fecha: "2026-11-18" },
];
