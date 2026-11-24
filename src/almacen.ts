import AsyncStorage from "@react-native-async-storage/async-storage";
import type { Gasto } from "./gastos.ts";

const CLAVE = "walletview.gastos";

/** Lee los gastos guardados; si no hay nada (primera vez) o el dato está dañado, devuelve null. */
export async function leerGastos(): Promise<Gasto[] | null> {
  try {
    const texto = await AsyncStorage.getItem(CLAVE);
    return texto ? (JSON.parse(texto) as Gasto[]) : null;
  } catch {
    return null;
  }
}

export async function guardarGastos(gastos: Gasto[]): Promise<void> {
  await AsyncStorage.setItem(CLAVE, JSON.stringify(gastos));
}
