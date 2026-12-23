# Jarvis · Asistente personal

Prototipo de aplicación web instalable (PWA) en español. Permite conversar por texto y voz, consultar la hora y gestionar una lista de tareas en el dispositivo.

## Primeros pasos

Requisitos: Node.js 22 o superior. No necesita instalar dependencias.

1. Descarga y descomprime el código.
2. Desde la carpeta, ejecuta `npm start`.
3. Abre http://127.0.0.1:8787.
4. Si quieres conversación con IA, obtén **tu propia** clave en https://aistudio.google.com/apikey y pégala en el campo de conexión. No la publiques ni la incluyas en el código. Google puede aplicar límites o costes según el plan. Para evitar gastos, comprueba que la facturación esté desactivada.

## Qué puede hacer

- Chat de texto y voz, según los permisos y compatibilidad del navegador.
- Casco animado mientras se reproduce la voz.
- Hora, fecha y tareas locales sin conexión de IA.
- Conversaciones con Gemini Flash-Lite por medio de un servidor que reenvía las peticiones a Google. Gemini es un servicio externo, no un modelo incluido en este repositorio.

Las tareas permanecen en el almacenamiento local del navegador. La clave API se mantiene en memoria de la pestaña, se transmite al servidor y a Google por petición; la aplicación no la guarda en disco, base de datos ni repositorio. Usa HTTPS fuera del ordenador local. Las conversaciones se procesan en Google; no introduzcas datos sensibles. El dictado y la voz pueden depender del proveedor del navegador o del sistema operativo.

## Código y despliegue

- `src/`: interfaz, PWA e imagen original de la mascota.
- `worker.mjs`: rutas del servidor y llamada a Gemini.
- `build.mjs`: genera el Worker en `dist/server/index.js`.
- `server.mjs`: servidor local de desarrollo.
- `npm test`: comprueba interfaz y manejo de peticiones con una API simulada.

Para publicar en producción se necesita un alojamiento compatible con Fetch API/Workers, HTTPS, límites de uso, revisión de seguridad y política de privacidad. El servidor de desarrollo solo escucha en 127.0.0.1. La versión web privada existente no se modifica al publicar esta copia del código.

## Licencia y marca

Código bajo licencia MIT (ver LICENSE). Esta copia emplea una mascota original y no incluye imágenes de personajes de Marvel, claves API, configuración privada ni datos personales de visitantes. Jarvis es un nombre de trabajo; conviene comprobar disponibilidad de marca antes de una distribución comercial.

**No afiliado a Marvel, Google, OpenAI ni sus productos.** Las licencias y términos de Gemini y de las herramientas del navegador son independientes del código de esta aplicación.
