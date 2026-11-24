import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, useWindowDimensions, View } from "react-native";
import { BarChart, PieChart } from "react-native-gifted-charts"; // librería externa de gráficas (usa react-native-svg)
import { GASTOS_INICIALES } from "./src/datos.ts";
import { guardarGastos, leerGastos } from "./src/almacen.ts";
import {
  CATEGORIAS, desplazarMes, formatoMoneda, mesCorto, mesDe, nombreMes, totalDelMes,
  totalesPorCategoria, totalesPorMes, ultimosMeses, validarMonto, type Gasto,
} from "./src/gastos.ts";

const AZUL = "#12213f";
const DORADO = "#e0a82e";

function hoy(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export default function App() {
  const { width } = useWindowDimensions();
  const [gastos, setGastos] = useState<Gasto[]>(GASTOS_INICIALES);
  const [mes, setMes] = useState(mesDe(hoy()));
  const [monto, setMonto] = useState("");
  const [categoria, setCategoria] = useState(CATEGORIAS[0].id);
  const [error, setError] = useState("");

  // Al abrir, se cargan los gastos guardados (si ya hay).
  useEffect(() => { leerGastos().then((g) => { if (g) setGastos(g); }); }, []);

  const actualizar = useCallback((lista: Gasto[]) => { setGastos(lista); guardarGastos(lista); }, []);

  // Datos que alimentan las gráficas: se recalculan solo cuando cambian los gastos o el mes.
  const porCategoria = useMemo(() => totalesPorCategoria(gastos, mes), [gastos, mes]);
  const total = useMemo(() => totalDelMes(gastos, mes), [gastos, mes]);
  const porMes = useMemo(() => totalesPorMes(gastos, ultimosMeses(mes, 6)), [gastos, mes]);

  const datosPastel = porCategoria.map((t) => ({
    value: t.total, color: t.categoria.color, text: `${Math.round(t.porcentaje)}%`,
  }));
  const datosBarras = porMes.map((m) => ({
    value: m.total, label: mesCorto(m.mes),
    frontColor: m.mes === mes ? DORADO : AZUL,
    topLabelComponent: () => <Text style={st.topBarra}>{m.total > 0 ? Math.round(m.total / 100) / 10 + "k" : ""}</Text>,
  }));
  const maximo = Math.max(1000, ...porMes.map((m) => m.total));

  const agregar = () => {
    try {
      const valor = validarMonto(monto);
      const dia = mesDe(hoy()) === mes ? hoy() : `${mes}-15`;
      const nuevo: Gasto = { id: Date.now(), monto: valor, categoria, fecha: dia };
      actualizar([...gastos, nuevo]);
      setMonto(""); setError("");
    } catch (e) { setError((e as Error).message); }
  };

  const gastosDelMes = gastos.filter((g) => mesDe(g.fecha) === mes).sort((a, b) => b.fecha.localeCompare(a.fecha));

  return (
    <View style={st.raiz}>
      <View style={st.cabecera}>
        <Text style={st.logo}>WalletView</Text>
        <Text style={st.sub}>Resumen de tus gastos mensuales</Text>
      </View>
      <ScrollView contentContainerStyle={{ padding: 14, paddingBottom: 40 }} keyboardShouldPersistTaps="handled">
        <View style={st.selector}>
          <Pressable style={st.flecha} onPress={() => setMes(desplazarMes(mes, -1))}><Text style={st.flechaTxt}>‹</Text></Pressable>
          <Text style={st.mes}>{nombreMes(mes)}</Text>
          <Pressable style={st.flecha} onPress={() => setMes(desplazarMes(mes, 1))}><Text style={st.flechaTxt}>›</Text></Pressable>
        </View>

        <View style={st.tarjeta}>
          <Text style={st.titulo}>Gastos por categoría</Text>
          {datosPastel.length === 0 ? <Text style={st.vacio}>Sin gastos en este mes.</Text> : (
            <>
              <View style={{ alignItems: "center", marginVertical: 8 }}>
                <PieChart
                  data={datosPastel} donut radius={105} innerRadius={64} isAnimated animationDuration={600}
                  showText textColor="#fff" textSize={12} fontWeight="bold"
                  centerLabelComponent={() => (
                    <View style={{ alignItems: "center" }}>
                      <Text style={st.centroTxt}>Total</Text>
                      <Text style={st.centroMonto}>{formatoMoneda(total)}</Text>
                    </View>
                  )}
                />
              </View>
              {porCategoria.map((t) => (
                <View key={t.categoria.id} style={st.leyenda}>
                  <View style={[st.punto, { backgroundColor: t.categoria.color }]} />
                  <Text style={st.leyendaNombre}>{t.categoria.nombre}</Text>
                  <Text style={st.leyendaValor}>{formatoMoneda(t.total)} · {t.porcentaje.toFixed(0)}%</Text>
                </View>
              ))}
            </>
          )}
        </View>

        <View style={st.tarjeta}>
          <Text style={st.titulo}>Últimos 6 meses</Text>
          {/* key: al cambiar los datos se vuelve a crear la gráfica; sin esto, con isAnimated las barras
              conservaban las alturas del mes anterior y solo cambiaban las etiquetas. */}
          <BarChart
            key={`${mes}-${porMes.map((m) => m.total).join("-")}`}
            data={datosBarras} width={width - 110} height={160} barWidth={28} spacing={16} initialSpacing={10}
            maxValue={maximo * 1.15} noOfSections={4} barBorderRadius={4} isAnimated
            yAxisThickness={0} xAxisThickness={1} xAxisColor="#c5cfe0" rulesColor="#e6ebf3"
            yAxisTextStyle={{ color: "#555", fontSize: 10 }} xAxisLabelTextStyle={{ color: "#333", fontSize: 11 }}
            formatYLabel={(v: string) => `${Math.round(Number(v) / 1000)}k`}
          />
          <Text style={st.nota}>La barra dorada es el mes seleccionado.</Text>
        </View>

        <View style={st.tarjeta}>
          <Text style={st.titulo}>Agregar gasto a {nombreMes(mes)}</Text>
          <TextInput style={st.input} value={monto} onChangeText={setMonto} placeholder="Monto (ej. 250.50)" keyboardType="decimal-pad" />
          <View style={st.chips}>
            {CATEGORIAS.map((c) => (
              <Pressable key={c.id} onPress={() => setCategoria(c.id)}
                style={[st.chip, { borderColor: c.color }, categoria === c.id && { backgroundColor: c.color }]}>
                <Text style={[st.chipTxt, categoria === c.id && { color: "#fff" }]}>{c.nombre}</Text>
              </Pressable>
            ))}
          </View>
          {error ? <Text style={st.error}>{error}</Text> : null}
          <Pressable style={st.boton} onPress={agregar}><Text style={st.botonTxt}>Agregar gasto</Text></Pressable>
        </View>

        <View style={st.tarjeta}>
          <Text style={st.titulo}>Movimientos del mes</Text>
          {gastosDelMes.length === 0 ? <Text style={st.vacio}>Sin movimientos.</Text> : gastosDelMes.map((g) => {
            const c = CATEGORIAS.find((x) => x.id === g.categoria)!;
            return (
              <View key={g.id} style={st.fila}>
                <View style={[st.punto, { backgroundColor: c.color }]} />
                <View style={{ flex: 1 }}>
                  <Text style={st.leyendaNombre}>{c.nombre}</Text>
                  <Text style={st.nota}>{g.fecha}</Text>
                </View>
                <Text style={st.leyendaValor}>{formatoMoneda(g.monto)}</Text>
                <Pressable onPress={() => actualizar(gastos.filter((x) => x.id !== g.id))} hitSlop={10}>
                  <Text style={st.quitar}>Quitar</Text>
                </Pressable>
              </View>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}

const st = StyleSheet.create({
  raiz: { flex: 1, backgroundColor: "#f3f1ea" },
  cabecera: { backgroundColor: AZUL, paddingTop: 56, paddingBottom: 16, paddingHorizontal: 16 },
  logo: { color: DORADO, fontSize: 28, fontWeight: "800" },
  sub: { color: "#fff", fontSize: 14 },
  selector: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 12 },
  flecha: { width: 44, height: 44, borderRadius: 22, backgroundColor: AZUL, alignItems: "center", justifyContent: "center" },
  flechaTxt: { color: "#fff", fontSize: 26, marginTop: -3 },
  mes: { fontSize: 20, fontWeight: "700", color: AZUL },
  tarjeta: { backgroundColor: "#fff", borderRadius: 12, padding: 14, marginBottom: 12 },
  titulo: { fontSize: 16, fontWeight: "700", color: AZUL, marginBottom: 6 },
  vacio: { color: "#555", paddingVertical: 12 },
  centroTxt: { fontSize: 12, color: "#555" },
  centroMonto: { fontSize: 15, fontWeight: "800", color: AZUL },
  leyenda: { flexDirection: "row", alignItems: "center", paddingVertical: 5 },
  punto: { width: 12, height: 12, borderRadius: 6, marginRight: 8 },
  leyendaNombre: { flex: 1, fontSize: 14, color: "#222" },
  leyendaValor: { fontSize: 14, fontWeight: "700", color: AZUL, marginRight: 10 },
  topBarra: { fontSize: 10, color: "#333", marginBottom: 2 },
  nota: { fontSize: 12, color: "#666" },
  input: { borderWidth: 1, borderColor: "#8a95ab", borderRadius: 8, padding: 12, fontSize: 16, marginTop: 4 },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 10 },
  chip: { borderWidth: 2, borderRadius: 18, paddingVertical: 7, paddingHorizontal: 12 },
  chipTxt: { fontSize: 13, fontWeight: "700", color: "#222" },
  error: { color: "#b00020", marginTop: 8 },
  boton: { backgroundColor: DORADO, borderRadius: 24, paddingVertical: 13, alignItems: "center", marginTop: 12, borderWidth: 2, borderColor: AZUL },
  botonTxt: { color: AZUL, fontWeight: "800", fontSize: 15 },
  fila: { flexDirection: "row", alignItems: "center", paddingVertical: 7, borderBottomWidth: 1, borderBottomColor: "#eee" },
  quitar: { color: "#a4262c", fontWeight: "700", fontSize: 13 },
});
