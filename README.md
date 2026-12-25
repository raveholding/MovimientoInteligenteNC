# Movimiento Inteligente · Sistema de Nahuel Cornu

Sistema de gestión de **Movimiento Inteligente**, entrenamiento personalizado de Nahuel Cornu, sobre **Sistema Vincular Business** (base de un solo dueño, igual que raveV2) con el módulo **Entrenamiento**.

- Menú público con los planes: `/` · Acceso: `/#acceso`
- **Un solo usuario:** la primera vez que se abre, Nahuel crea su cuenta (nombre, correo de Gmail y PIN de 4 a 6 números) y recibe un código de recuperación que se muestra una sola vez. No hay usuarios ni PIN de fábrica. Si olvida el PIN: «Olvidé mi PIN» con su Gmail y el código. Los datos quedan en ese equipo (sin nube): hacer respaldos en Sistema › Importar / Exportar.
- App del alumno: `/socio.html` (cada alumno recibe la suya por WhatsApp desde su ficha)

Trae **alumnos, cobros y rutinas de ejemplo** para verlo funcionando. Se borran desde Sistema › Configuración › Datos de la demo, y los planes y precios se ajustan en Entrenamiento › Planes.

## Módulo Entrenamiento

- **Alumnos:** ficha con estado del plan, progreso (mediciones y gráficos), programa e historial; congelar por vacaciones o lesión; avisos de vencimiento y riesgo de abandono por WhatsApp.
- **Agenda:** horarios fijos de cada alumno según su plan (1, 2 o 3 sesiones semanales), presencial o virtual, con asistencia.
- **Programas:** entrenador inteligente por reglas (objetivo, nivel, lesiones, equipamiento disponible y modalidad virtual en casa), con cargas editables, videos y envío por WhatsApp.
- **Planes:** 1, 2 o 3 sesiones semanales y programación virtual (precios de ejemplo). Se cobran en **Vender** (caja, comprobante y ARCA) y al cobrarse extienden el vencimiento.
- **Asistencia:** registro por QR de la app o documento.
- **Equipamiento:** estado y mantenimiento de los elementos.

Además: caja, inventario, Club de clientes, Atención al cliente, Recursos Humanos, facturación ARCA y menú público de Sistema VB.

## Límites

- Sin nube: el sistema se entrega sin Supabase (el código de sincronización queda apagado y la entrada «Nube» oculta). Los datos quedan en el navegador de este equipo. Hacé respaldos en Sistema › Importar / Exportar.
- El link de pago es fijo; el pago se confirma cobrando la cuota en Vender.
- WhatsApp asistido: cada mensaje lo envía una persona.

## Código

**V29.8 (2026-12-06):** cuenta única con Gmail y PIN propio (`fuente/p11n-cuenta.js`); se quitaron de este sistema las funciones de demo (reiniciar, borrado automático al actualizar, usuarios de prueba), para que una actualización nunca borre los datos del cliente.

**V29.7 (2026-12-06):** base alineada con la demo de gimnasios actual (V27.x): barra por secciones con íconos, «¿Qué querés hacer?», paneles y botones grandes, vista de celular con barra inferior, kit de edición y borrado con deshacer, Atención al cliente con Hoy, Agenda y Pipeline, rediseño de Inventario, Caja y Mermas, Vender con fotos, canchas/turnos, tienda y «Mi cuenta», videos de ejercicios ampliados. Mantiene la marca de Movimiento Inteligente. Sin nube.

**V29.1 (2026-11-13):** base Sistema VB V26.71 completa (centro de canales con un clic en Atención al cliente, cobros digitales compactos), panel de negocio ordenado en el celular, cabecera no fija en móvil, app instalable con la marca propia y sin módulos de reparto.

**V26.71 (2026-11-13):** tarjeta compacta de «Detalle de los cobros digitales».

**V26.70 (2026-11-12):** Atención al cliente → **🔌 Canales**: los 8 canales (tienda web y chat, WhatsApp Business, Instagram, Messenger, Telegram, correo, TikTok, Tiendanube) con «⚡ Conectar todo con un clic», asistente Rápido / Integrado y botones publicados para los socios. El modo integrado usa la función `canales` de Sistema VB (AlmacenRAVE/supabase/functions/canales) cuando el sistema trabaja con la nube.

`fuente/` es una copia de la fuente de Sistema VB (`AlmacenRAVE/fuente`, V26.65) con `p11-gym.js` y el perfil `nc`. Compilar: `cd fuente && python3 build.py nc ../index.html`.

Desarrollado por **Vincular Business** · Celular (387) 4484132 · https://www.vincularbusiness.com.ar/ · vincularbusiness@gmail.com · *“Tu idea, en buenas manos.”*

## Portero digital (`portero.html`)

Para la tablet o el celular de la entrada. Se abre desde Gimnasio › Acceso › "Abrir el portero".
- **Socios / alumnos:** entran con el QR dinámico de la app (lector USB o Bluetooth tipo teclado) o escribiendo su DNI. El portero lee los datos del sistema en el mismo equipo y valida la cuota: al día abre, en período de gracia abre con aviso, vencida, congelada o de baja no abre y ofrece llamar a Administración. Cada ingreso aparece solo en Control de acceso.
- Timbre por áreas con avisos al celular (ntfy o WhatsApp), timbre por QR desde el celular del visitante (`timbre.html`), pases de visita, PIN del equipo, PIN de coacción, tarjeta NFC, horarios, emergencia, asistente de voz y relé ESP32.
- Panel de configuración: doble toque en una zona libre de la pantalla. PIN de fábrica 1234 (cambiarlo en la puesta en marcha).
- Requisito: abrir el sistema al menos una vez en ese mismo equipo y navegador, para que el portero tenga los socios. La carpeta `face/` sólo se usa si se activa el reconocimiento facial del personal (apagado de fábrica).

## Mejoras de Vincular Business (24/12/2026)
- Al marcar un artículo (toque, buscador o lector) el sistema pasa **siempre directo a la cantidad**; con Enter vuelve al buscador. En el celular aparece la barra de cantidad con − y +.
- Menú lateral que se pliega solo o queda fijo, y barra superior con botones parejos. No cambia funciones ni datos.
- Es una capa al final de `index.html` (`<script id="vb-mejoras">`). **Después de cada armado** hay que volver a aplicarla: `python3 <AlmacenRAVE>/tools/mejoras/inyectar.py index.html --asistente` (repetible).
- 25/12/2026: asistente inteligente completo de Vincular Business (avisos, voz con Alt + V y cambio de precios con confirmación). Se ajusta en Configuración → Asistente inteligente.

## Control de caja (25/12/2026)
- Cierre ciego: quien atiende cuenta y entrega la caja sin ver ventas ni lo esperado (un solo recuento); el dueño o el encargado la revisa y la sella en «Control de caja».
- Queda registro de lo que se quita de un ticket, los tickets borrados, los descartados en pausa y lo que quedó cargado al cerrar el sistema, con un resumen por empleado.
- Rebajas grandes con permiso del encargado, conteo del día y pérdidas del mes. Se ajusta en Control de caja → Ajustes; se apaga en Módulos.
- Está en la capa `vb-mejoras`: al repetir `inyectar.py` sumar `--control`.
