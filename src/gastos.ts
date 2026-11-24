// Lógica pura de WalletView: totales por categoría y por mes. No depende de React Native,
// así que se prueba directamente en Node. Las gráficas solo reciben los resultados de estas funciones.

export interface Categoria { id: string; nombre: string; color: string }
export interface Gasto { id: number; monto: number; categoria: string; fecha: string } // fecha: AAAA-MM-DD

export const CATEGORIAS: Categoria[] = [
  { id: "comida", nombre: "Comida", color: "#e0a82e" },
  { id: "transporte", nombre: "Transporte", color: "#3b82c4" },
  { id: "renta", nombre: "Renta", color: "#12213f" },
  { id: "ocio", nombre: "Ocio", color: "#c1604a" },
  { id: "salud", nombre: "Salud", color: "#4f9d69" },
];

const MESES = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];

/** Mes de una fecha: "2026-11-05" -> "2026-11". */
export function mesDe(fecha: string): string { return fecha.slice(0, 7); }

/** "2026-11" -> "Noviembre 2026". */
export function nombreMes(mes: string): string {
  const [anio, m] = mes.split("-").map(Number);
  return `${MESES[m - 1]} ${anio}`;
}

/** Abreviatura para el eje de las barras: "2026-11" -> "Nov". */
export function mesCorto(mes: string): string { return MESES[Number(mes.split("-")[1]) - 1].slice(0, 3); }

/** Suma o resta meses: desplazarMes("2026-01", -1) -> "2025-12". */
export function desplazarMes(mes: string, delta: number): string {
  const [anio, m] = mes.split("-").map(Number);
  const indice = anio * 12 + (m - 1) + delta;
  const nuevoAnio = Math.floor(indice / 12);
  return `${nuevoAnio}-${String((indice % 12) + 1).padStart(2, "0")}`;
}

/** Los n meses que terminan en "mes", del más antiguo al más reciente. */
export function ultimosMeses(mes: string, n: number): string[] {
  const lista: string[] = [];
  for (let i = n - 1; i >= 0; i--) lista.push(desplazarMes(mes, -i));
  return lista;
}

export function totalDelMes(gastos: Gasto[], mes: string): number {
  return gastos.filter((g) => mesDe(g.fecha) === mes).reduce((suma, g) => suma + g.monto, 0);
}

export interface TotalCategoria { categoria: Categoria; total: number; porcentaje: number }

/** Total gastado por categoría en el mes, de mayor a menor. Las categorías sin gasto no aparecen. */
export function totalesPorCategoria(gastos: Gasto[], mes: string): TotalCategoria[] {
  const totalMes = totalDelMes(gastos, mes);
  return CATEGORIAS
    .map((categoria) => {
      const total = gastos.filter((g) => mesDe(g.fecha) === mes && g.categoria === categoria.id).reduce((s, g) => s + g.monto, 0);
      return { categoria, total, porcentaje: totalMes === 0 ? 0 : (total / totalMes) * 100 };
    })
    .filter((t) => t.total > 0)
    .sort((a, b) => b.total - a.total);
}

/** Total de cada uno de los meses indicados (para la gráfica de barras). */
export function totalesPorMes(gastos: Gasto[], meses: string[]): { mes: string; total: number }[] {
  return meses.map((mes) => ({ mes, total: totalDelMes(gastos, mes) }));
}

/** Convierte el texto del formulario en un monto válido; lanza un error con mensaje claro si no lo es. */
export function validarMonto(texto: string): number {
  const limpio = texto.replace(",", ".").trim();
  const monto = Number(limpio);
  if (limpio === "" || !Number.isFinite(monto)) throw new Error("Escribe un monto numérico.");
  if (monto <= 0) throw new Error("El monto debe ser mayor a 0.");
  if (monto > 1_000_000) throw new Error("El monto es demasiado grande.");
  return Math.round(monto * 100) / 100;
}

export function formatoMoneda(valor: number): string {
  return "$" + valor.toLocaleString("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
