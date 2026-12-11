# Validación Responsiva y Auditoría UX/UI — ESM Soluciones

Documento de verificación visual, responsividad y refinamiento **Material Design 3 + BEM** realizado sobre la landing corporativa y el panel operativo Help Desk en `https://esmsoluciones.lat`.

---

## 1. Breakpoints y Comportamiento Adaptativo

| Viewport | Ancho de Prueba | Layout Aplicado | Validación |
| :--- | :--- | :--- | :--- |
| **Mobile** | `375px × 812px` | Topbar compacta, drawer colapsable, vistas en tarjetas apiladas (`.m3-mobile-cards`) | Sin scroll horizontal; acciones accesibles al pulgar |
| **Tablet** | `768px × 1024px` | Grillas adaptativas de 2 columnas y barra de filtros en wrap limpio | Jerarquía visual conservada sin solapamientos |
| **Desktop** | `1440px × 900px` | Navigation rail lateral fijo, tablas de datos completas (`.m3-table`) y modales centrados | Lectura fluida, controles alineados y densidad equilibrada |

---

## 2. Hallazgos de Auditoría y Mejoras Aplicadas

| Área | Hallazgo detectado | Corrección implementada |
| :--- | :--- | :--- |
| **Landing Corporativa** | Referencias internas técnicas visibles en portada pública | Enfoque 100% comercial para ESM Soluciones con acceso discreto al portal |
| **Seguridad en Login** | Placeholders y accesos rápidos exponían correos del equipo | Eliminación de accesos rápidos y placeholders neutros |
| **Identidad Visual** | Favicon genérico de Vite en pestaña del navegador | Favicon corporativo propio de ESM Soluciones |
| **Controles `<select>`** | Texto desalineado verticalmente en Chromium/Linux | `appearance: none` + chevron SVG personalizado y `line-height` consistente |
| **Campos de Búsqueda** | Placeholders largos truncados en barra de filtros desktop | `min-width: 220px` en buscadores inline y textos concisos (`Buscar ticket...`, `Buscar equipo...`, `Buscar cliente...`) |
| **Tarjetas Móviles** | Separador `·` huérfano cuando el serial del equipo salta de línea | Eliminado el prefijo `·` en la línea del cliente dentro de `EquipmentsPage` |

---

## 3. Criterios de Aceptación UX

- Contraste de texto y botones acorde a tokens M3 (`--md-sys-color-on-surface`, `--md-sys-color-primary`).
- Estados de carga, vacío y error manejados explícitamente en cada vista del panel.
- Consistencia visual entre la landing pública (`/`) y la consola privada (`/app`).
