# 4. Requisitos y políticas de la plataforma

## Elementos obligatorios de la ficha en Google Play

| Elemento | Requisito | Estado en este repositorio |
|---|---|---|
| Nombre | Hasta 30 caracteres | "WalletView" (10) |
| Descripción breve | Hasta 80 caracteres | `store/descripcion.md` |
| Descripción completa | Hasta 4000 caracteres, sin promesas engañosas | `store/descripcion.md` |
| Ícono | PNG 512 × 512 | `assets/icon.png` (1024 × 1024, se reduce al subir) |
| Gráfico de funciones | JPG o PNG 1024 × 500 | `store/feature-graphic-1024x500.png` |
| Capturas de pantalla | Mínimo 2 de teléfono, entre 320 y 3840 px por lado | 4 en `store/capturas/` (1179 × 2556) |
| Categoría | Una categoría de la tienda | Finanzas |
| Política de privacidad | URL pública (obligatoria si se maneja información de usuario; recomendada siempre) | `store/politica-de-privacidad.md` (hay que publicarla en una URL, por ejemplo GitHub Pages) |
| Clasificación de contenido | Cuestionario IARC | Sin violencia, sin contenido sexual, sin juego de azar, sin compras: apta para todos |
| Seguridad de los datos | Formulario de datos recopilados y compartidos | **No se recopila ni se comparte ningún dato**: todo se guarda en el dispositivo (AsyncStorage) |
| Público objetivo | Rango de edad | Mayores de 13 años (no está dirigida a niños, así que no entra en la política para familias) |
| Anuncios y compras | Declarar si hay | No contiene anuncios ni compras dentro de la app |

## Documentación técnica requerida

| Documento | Para qué sirve | Dónde está |
|---|---|---|
| **Manifiesto** (`AndroidManifest.xml`) | Declara paquete, versión, permisos y componentes. Expo lo genera a partir de `app.json`. | `app.json`: paquete `com.isrraelutsc.walletview`, `versionCode` 1, `permissions: []` |
| **Certificado y clave de carga** (*upload key*) | Identifica al desarrollador al subir el AAB | Lo genera y guarda EAS Credentials; no se sube al repositorio |
| **Firma de la app** | Garantiza que las actualizaciones vienen del mismo autor | Play App Signing: Google custodia la clave de firma |
| **Firma digital en iOS** | Certificado de distribución y perfil de aprovisionamiento | Fase 2 (iOS); no aplicable en esta entrega |
| **Cuenta de servicio de Google** | Permite a `eas submit` subir el AAB sin usar la contraseña personal | `secrets/` (ignorado por git) |

## Políticas de contenido y seguridad aplicables

- **Datos del usuario:** WalletView no transmite datos; aun así la política de privacidad lo declara y Play lo verifica contra el formulario de seguridad de datos.
- **Permisos:** la app no solicita ninguno; Play rechaza apps que piden permisos sin uso evidente.
- **Contenido financiero:** las apps de finanzas deben dejar claro que no prestan dinero ni dan asesoría; WalletView solo registra gastos y lo dice en su descripción.
- **Comportamiento engañoso y propiedad intelectual:** el ícono y los textos son propios; no se usan marcas ajenas.
- **Nivel de API objetivo:** Google Play exige que las apps nuevas apunten a un nivel reciente de Android. Lo fija el SDK de Expo; antes de publicar se revisa en Play Console que el AAB cumpla el nivel vigente.
- **64 bits:** React Native compila para arquitecturas de 64 bits, requisito de la tienda.

## Validaciones previas al envío

1. `npm run typecheck` y `npm test` sin errores (en CI y en local).
2. `expo config` muestra paquete, versión y permisos correctos.
3. Prueba del APK `preview` en un teléfono real: instala, abre, agrega un gasto, cambia de mes y conserva los datos al reiniciar.
4. Play Console ejecuta su **informe previo al lanzamiento** (pruebas automáticas en dispositivos reales) y se revisan los avisos.
5. Se comprueba que el número de versión (`versionCode`) es mayor al anterior.
6. Se revisan los formularios: ficha, clasificación, seguridad de datos y política de privacidad, antes de pulsar "Enviar a revisión".
