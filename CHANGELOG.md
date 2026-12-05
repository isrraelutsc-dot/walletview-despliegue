# Historial de cambios

El formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y las versiones siguen [SemVer](https://semver.org/lang/es/).

## [1.0.0] · 2026-12-05
### Añadido
- Identidad de publicación: paquete `com.isrraelutsc.walletview`, `versionCode` 1, ícono y ícono adaptativo.
- Perfiles de build en `eas.json` (development, preview en APK, production en AAB).
- Flujo de GitHub Actions: valida tipos y pruebas en cada cambio y empaqueta al crear una etiqueta `v*`.
- Ficha de tienda (descripción, política de privacidad, gráfico y capturas) y documentación técnica.
- Paquete Android verificable en `release/` con suma SHA-256.

## [0.2.0] · 2026-11 (AVS.03.06.01)
### Corregido
- Las barras conservaban alturas al cambiar de mes (se agregó `key` a `BarChart`).

## [0.1.0] · 2026-11 (AVS.03.06.01)
### Añadido
- Dashboard con gráficas de pastel y barras, alta de gastos y almacenamiento local.
