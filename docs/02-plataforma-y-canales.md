# 2. Plataforma y canales de distribución

## Plataforma elegida: Google Play

| | Google Play | Apple App Store |
|---|---|---|
| Cuenta | Pago único (25 USD) | Programa de desarrolladores (99 USD al año) |
| Revisión | Automática y manual; suele tardar horas o pocos días | Revisión manual; suele tardar de uno a dos días |
| Equipo necesario | Cualquier sistema operativo | Una Mac con Xcode (o servicio en la nube) |
| Formato | AAB | IPA |

**Justificación.** El equipo no cuenta con una Mac con Xcode ni con la cuota anual de Apple. Android permite empezar con un costo único y un flujo de revisión más ágil, y los usuarios de una app de gastos personales en México son mayoritariamente de Android. La versión de iOS queda como segunda fase con el mismo código (el proyecto ya define `bundleIdentifier` y `buildNumber`).

## Canales disponibles en Google Play

| Canal | Quién lo ve | Ventajas | Desventajas |
|---|---|---|---|
| **Prueba interna** | Hasta 100 testers, por correo | Disponible en minutos, sin revisión larga; ideal para verificar el flujo de instalación | Pocos usuarios; no es público |
| **Prueba cerrada** | Lista de testers o grupos | Retroalimentación real antes de publicar; las cuentas personales nuevas deben cumplir un mínimo de testers durante un periodo antes de producción | Hay que reclutar y mantener testers |
| **Prueba abierta** | Cualquiera que se una | Más alcance y pruebas de carga reales | Los defectos son visibles al público |
| **Producción** | Todo el público | Máximo alcance y descubrimiento | Un error afecta a todos; la revisión es más estricta |
| **APK por enlace** (fuera de tienda) | Quien reciba el enlace | Inmediato, sin cuenta ni revisión | No hay actualizaciones automáticas; el usuario debe permitir "orígenes desconocidos"; menos confianza |

**Canal seleccionado: prueba interna → prueba cerrada → producción.** Se empieza en interna porque verifica en minutos que el AAB firmado se instala y abre; después cerrada para reunir testers reales y cumplir el requisito de la cuenta; y se pasa a producción con despliegue escalonado (por ejemplo 20 % de los usuarios primero) para detener la publicación si aparece un fallo. La política exacta de testers y plazos de las cuentas nuevas debe confirmarse en Play Console al momento de publicar, porque Google la modifica.
