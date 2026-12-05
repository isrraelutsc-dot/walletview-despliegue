# WalletView · empaquetado y despliegue

App móvil de gastos personales (React Native + Expo) con gráficas de pastel y de barras por categoría y por mes. Este repositorio contiene la app **preparada para publicarse en Google Play**: configuración de empaquetado, automatización, documentación técnica y materiales de la ficha de tienda.

Actividad **AVS.04.01.01 Herramientas para empaquetado y despliegue** · Desarrollo de Aplicaciones Móviles · UTSC.

| Decisión | Elección |
|---|---|
| Formato de empaquetado | **AAB** (Android App Bundle); APK solo para pruebas internas |
| Plataforma de distribución | **Google Play** (Play Console) |
| Canal | Prueba interna → prueba cerrada → producción |
| Herramientas | Expo EAS Build + EAS Submit, GitHub Actions |
| Firma | Play App Signing (Google guarda la clave de firma; EAS guarda la clave de carga) |

## Estructura

```
walletview-despliegue/
├── App.tsx, src/, test/         Código de la app y pruebas (npm test)
├── app.json                     Identidad de la app: paquete, versión, ícono, permisos
├── eas.json                     Perfiles de build (development, preview, production) y envío a Play
├── assets/                      icon.png (1024) y adaptive-icon.png
├── store/                       Ficha de tienda: descripción, política de privacidad, gráfico y capturas
├── docs/                        Documentación técnica (01 a 05)
├── release/                     Paquete empaquetado verificable + SHA256SUMS.txt
├── .github/workflows/build.yml  Validación automática y build al crear una etiqueta vX.Y.Z
└── CHANGELOG.md                 Historial de versiones
```

## Documentación

1. [Formato de empaquetado y herramientas](docs/01-empaquetado.md)
2. [Plataforma y canales de distribución](docs/02-plataforma-y-canales.md)
3. [Despliegue paso a paso](docs/03-despliegue-paso-a-paso.md)
4. [Requisitos, políticas y lista de verificación](docs/04-requisitos-y-politicas.md)
5. [Control de versiones](docs/05-control-de-versiones.md)

## Qué es real y qué es simulación

- **Real y comprobable:** la app compila y pasa `tsc` y 8 pruebas; `expo config` valida la configuración; `expo export` genera el bundle de Android (Hermes) que va dentro del AAB. Está en `release/` con su suma SHA-256.
- **Simulado:** el AAB **firmado** y su envío a Play Console. Se generan con EAS en la nube usando una cuenta de Expo y una cuenta de Google Play Console (con cuota de registro) que este proyecto escolar no contrató. El procedimiento exacto está en `docs/03-despliegue-paso-a-paso.md`.

## Comandos

```bash
npm ci                 # instalar dependencias exactas
npm run typecheck      # revisar tipos
npm test               # pruebas
npm run export:android # generar el bundle de Android
eas build --platform android --profile production   # AAB firmado (requiere cuenta EAS)
```
