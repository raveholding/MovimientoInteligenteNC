# Movimiento Inteligente · Sistema de Nahuel Cornu

Entrenamiento personalizado, sobre **Vincular Business 1.0**. Desde el 30/12/2026 sale de la **fuente única** (repositorio AlmacenRAVE): recibe siempre la última versión. No se edita este repositorio a mano.

- Web con los planes: `/` · Ingreso: doble clic en el logo o `/#acceso` · App del alumno: `/socio.html` (cada alumno recibe la suya por WhatsApp)
- **Un solo usuario:** la primera vez Nahuel crea su cuenta (nombre, Gmail y PIN) y recibe un código de recuperación que se muestra una sola vez.
- **Sin nube:** los datos quedan en ese equipo y navegador. Hay que descargar el respaldo (Configuración → Respaldo); el Inicio lo recuerda si pasan 7 días. Una versión nueva no borra los datos.
- Trae alumnos, cobros y programas de ejemplo: Configuración → «Empezar con mis datos» los borra y deja la cuenta, los planes y los ejercicios.

## Armado (desde AlmacenRAVE)

```
sh tools/clientes/armar-movimiento.sh /tmp/cli/mov <carpeta de este repositorio>
python3 fuente/pruebas/nc1.py      # con /tmp/cli/mov servido en el puerto 8811
```

Las carpetas `fuente/`, `tools/` y `face/` son del sistema anterior: quedan sólo como historial y ya no se usan para armar.

Desarrollado por **Vincular Business** · (387) 448-4132 · vincularbusiness@gmail.com
