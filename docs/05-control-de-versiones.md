# 5. Control de versiones

**Plataforma:** GitHub (repositorio `walletview-despliegue` en la cuenta isrraelutsc-dot). **Herramienta:** Git.

## Cómo se usa durante el proyecto

- **Ramas:** `main` siempre contiene código que compila y pasa las pruebas. El trabajo nuevo se hace en ramas cortas (`feature/…`, `fix/…`) y se une a `main` por *pull request*.
- **Commits pequeños y descriptivos:** un cambio por commit, con el verbo en pasado ("Corrige barras que conservaban alturas al cambiar de mes"). Así `git log` cuenta la historia y `git revert` deshace un cambio puntual.
- **Etiquetas de versión (SemVer):** `v1.0.0` marca el commit exacto que se empaquetó. Mayor = cambios incompatibles, menor = funciones nuevas, parche = correcciones.
- **Relación con las tiendas:** `version` (la que ve el usuario) sigue SemVer; `versionCode` (entero que exige Android) sube con cada envío. La etiqueta de Git, `version` y `versionCode` deben poder rastrearse entre sí.
- **CHANGELOG.md:** resume qué cambió en cada versión para el equipo y para la nota de versión de la tienda.
- **Secretos fuera del repositorio:** `.gitignore` bloquea claves, cuentas de servicio y `.env`. Los tokens viven en *GitHub Secrets*.
- **Automatización:** GitHub Actions valida cada cambio y empaqueta solo desde etiquetas.

## Historial de etiquetas

| Etiqueta | Contenido |
|---|---|
| `v0.1.0` | Dashboard con gráficas y alta de gastos |
| `v0.2.0` | Corrección de barras al cambiar de mes |
| `v1.0.0` | Primera versión preparada para publicación (config de empaquetado, ficha y paquete verificable) |

## Retos con repositorios y cómo resolverlos

| Reto | Estrategia |
|---|---|
| Subir por error una clave o un token | `.gitignore` desde el primer commit; si pasa, revocar la clave de inmediato (borrar el commit no basta porque queda en el historial) |
| Conflictos al unir ramas | Ramas cortas, `git pull --rebase` seguido y revisión por *pull request* |
| No saber qué código generó cierto paquete | Etiquetas por versión y suma SHA-256 del paquete |
| Archivos pesados (paquetes, capturas) | Guardar solo lo necesario; los binarios finales se publican como *Release* y no en el historial |
| Cuentas distintas en la misma computadora (escolar y de trabajo) | Cambiar de cuenta con `gh auth switch` antes de subir y revisar `git config user.email` |
