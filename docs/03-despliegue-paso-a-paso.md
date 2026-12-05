# 3. Despliegue paso a paso

Herramientas: **Expo EAS** (build y envío) y **GitHub Actions** (automatización). Cada paso indica si se hizo en este repositorio o si requiere una cuenta que el proyecto escolar no contrató.

| # | Paso | Comando o acción | Estado |
|---|---|---|---|
| 1 | Instalar dependencias exactas | `npm ci` | Hecho |
| 2 | Revisar tipos | `npm run typecheck` (`tsc --noEmit`) | Hecho, sin errores |
| 3 | Pruebas automáticas | `npm test` | Hecho, 8 de 8 pasan |
| 4 | Validar la configuración de la app | `npx expo config --type public` | Hecho: paquete, versión, ícono y permisos vacíos |
| 5 | Empaquetar el JavaScript a Hermes | `npm run export:android` | Hecho: bundle de 2.1 MB, 769 módulos |
| 6 | Comprobar integridad del paquete | `shasum -a 256` → `release/SHA256SUMS.txt` | Hecho |
| 7 | Iniciar sesión en EAS | `eas login` | Requiere cuenta Expo |
| 8 | Configurar el proyecto | `eas build:configure` (ya existe `eas.json`) | Requiere cuenta Expo |
| 9 | Generar la clave de carga | La primera vez, `eas build` pregunta si genera el *keystore*; se responde que sí y EAS lo guarda | Requiere cuenta Expo |
| 10 | Construir el AAB firmado | `eas build --platform android --profile production` | Requiere cuenta Expo |
| 11 | Probar el APK de prueba (opcional) | `eas build --platform android --profile preview` e instalar el APK en un teléfono | Requiere cuenta Expo |
| 12 | Crear la app en Play Console | Nombre, idioma, tipo "App", gratuita | Requiere cuenta Play |
| 13 | Llenar la ficha y los formularios de política | Ver `04-requisitos-y-politicas.md` | Materiales listos en `store/` |
| 14 | Crear una cuenta de servicio de Google | Permiso de "Liberar" en Play Console; JSON guardado en `secrets/` (ignorado por git) | Requiere cuenta Play |
| 15 | Enviar el AAB a prueba interna | `eas submit --platform android --profile production` | Requiere ambas cuentas |
| 16 | Subir a prueba cerrada y luego a producción | Play Console → Promocionar versión; despliegue escalonado | Requiere cuenta Play |

## Automatización (CI/CD)

`.github/workflows/build.yml` hace dos trabajos:
1. **validar**, en cada *pull request* y en `main`: `npm ci`, `typecheck` y `npm test`. Si algo falla, no se empaqueta.
2. **empaquetar**, solo cuando se crea una etiqueta `v*` (por ejemplo `v1.0.1`) **y** el repositorio tiene la variable `EAS_HABILITADO=true`: lanza `eas build` en producción con el token guardado como *secret* `EXPO_TOKEN`. En este proyecto escolar la variable no está activada porque no hay cuenta de EAS contratada, por lo que el trabajo se omite en lugar de fallar.

De esta forma una versión publicada siempre sale de un commit con pruebas verdes y una etiqueta que la identifica.

## Consideraciones técnicas y recomendaciones

- **Nunca** subir al repositorio claves de firma, la cuenta de servicio de Google ni tokens: `.gitignore` bloquea `*.jks`, `*.keystore`, `secrets/` y `.env*`.
- Guardar una copia de la clave de carga en un gestor de contraseñas; aunque Play permite restablecerla, tarda días.
- Subir de versión en cada envío: `versionCode` (entero, nunca se repite) y `version` (lo que ve el usuario). Con `appVersionSource: remote` y `autoIncrement`, EAS incrementa `versionCode` solo.
- Probar siempre el APK `preview` en un teléfono físico antes de promocionar a producción.
- Usar despliegue escalonado en producción para poder detenerlo.
- Si la app llegara a usar red, ubicación o cámara, hay que declarar los permisos en `app.json`, actualizar la política de privacidad y el formulario de seguridad de datos.
