# 1. Formato de empaquetado y herramientas

## Formatos que existen

| Formato | Plataforma | Qué es | Uso |
|---|---|---|---|
| **APK** (Android Package Kit) | Android | Archivo instalable completo: código, recursos y manifiesto, ya firmado. Un solo archivo para todos los dispositivos. | Pruebas internas e instalación directa (sideload). |
| **AAB** (Android App Bundle) | Android | Paquete de publicación. No se instala directo: Google Play lo toma y genera el APK óptimo para cada dispositivo (arquitectura, densidad de pantalla, idioma). | **Obligatorio para apps nuevas en Google Play.** |
| **IPA** (iOS App Store Package) | iOS | Paquete firmado de iOS; se sube a App Store Connect. | Distribución en App Store y TestFlight. |

## Formato elegido: AAB

**Descripción.** El AAB contiene el bundle de JavaScript de la app compilado a bytecode Hermes, los recursos (ícono) y el manifiesto con el paquete `com.isrraelutsc.walletview`, la versión y la lista de permisos. Se firma con una clave de carga (*upload key*) y Google Play lo vuelve a firmar con la clave de firma de la app (*Play App Signing*).

**Justificación técnica.**
1. Google Play exige AAB para apps nuevas; un APK ya no es aceptado como paquete de publicación.
2. Play genera APK por dispositivo, así que cada usuario descarga menos (no recibe recursos de densidades o arquitecturas que no usa).
3. Con Play App Signing, si se pierde la clave de carga se puede restablecer; con una firma propia en un APK, perderla impide actualizar la app para siempre.
4. Mantengo el **APK** solo como perfil `preview` de pruebas internas, porque se instala directo sin pasar por la tienda.

WalletView es una app de bajo peso (el bundle Hermes de Android pesa 2.1 MB) y sin permisos, por lo que el beneficio de tamaño es modesto; el motivo decisivo es el requisito de la tienda y la recuperación de claves.

## Herramientas para generar el paquete

| Herramienta | Función en este proyecto |
|---|---|
| **Metro** | Agrupa los 769 módulos de la app y sus dependencias en un solo bundle. |
| **Hermes** | Compila el JavaScript a bytecode (`.hbc`): arranque más rápido y menos memoria. |
| **Gradle** | Sistema de compilación de Android; arma el APK/AAB. Lo ejecuta EAS en sus servidores. |
| **Expo EAS Build** | Servicio en la nube que ejecuta Gradle (Android) o Xcode (iOS) sin instalar el SDK de Android ni Xcode. |
| **EAS Credentials** | Genera y guarda la clave de carga de forma segura. |
| **bundletool** (opcional) | Genera APK desde un AAB para probarlo localmente. |

Nota: en el equipo de desarrollo no hay Android SDK ni Xcode; por eso el empaquetado final se delega a EAS Build.

## Evidencia generada en este repositorio

- `npx expo export --platform android` produjo el bundle Hermes `AppEntry-….hbc` (2.1 MB, 769 módulos). Se guardó comprimido en `release/walletview-1.0.0-android-bundle.zip` con su suma SHA-256 (`release/SHA256SUMS.txt`), para poder comprobar que el archivo no cambió.
