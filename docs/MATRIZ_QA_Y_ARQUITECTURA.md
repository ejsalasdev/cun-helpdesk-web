# Matriz de Pruebas QA y Arquitectura Frontend — ESM Soluciones

Registro de aseguramiento de calidad (QA), reglas de negocio validadas y trazabilidad arquitectónica del portal web de **ESM Soluciones**.

- **Frontend en producción:** https://esmsoluciones.lat
- **Backend / Swagger:** https://api.esmsoluciones.lat/docs
- **Repositorio Frontend:** https://github.com/ejsalasdev/cun-web-helpdesk-front
- **Repositorio Backend:** https://github.com/ejsalasdev/cun-web-helpdesk-back

---

## 1. Arquitectura de Módulos y Flujo de Datos

```mermaid
flowchart LR
  UI["React 19 + TypeScript\n(Landing + Consola M3)"] -->|"fetch + Bearer JWT"| API["FastAPI REST API\n(api.esmsoluciones.lat)"]
  UI -->|"BEM + CSS Tokens"| Design["Material Design 3\ntokens.css / components.css"]
  API --> DB[("PostgreSQL\nNeon Serverless")]
```

| Módulo | Ruta | Responsabilidad principal |
| :--- | :--- | :--- |
| **Landing Corporativa** | `/` | Presentación pública de servicios TI sin exponer datos internos ni credenciales |
| **Autenticación** | `/login` | Inicio de sesión JWT y flujo de cambio obligatorio de contraseña temporal |
| **Dashboard Operativo** | `/app` | Indicadores de tickets activos, estado del backend y accesos rápidos |
| **Gestión de Tickets** | `/app/tickets` | Creación, edición, filtrado por estado/prioridad y cierre de órdenes |
| **Inventario de Equipos** | `/app/equipments` | Registro de activos por cliente, tipo de hardware y número de serie |
| **Directorio de Clientes** | `/app/clients` | Administración de clientes corporativos y datos de contacto |

---

## 2. Matriz de Casos de Prueba (QA)

| ID | Módulo / Flujo | Escenario Validado | Resultado Esperado | Estado |
| :--- | :--- | :--- | :--- | :--- |
| **QA-01** | Autenticación | Login con credenciales válidas (`admin` / `technician`) | Emisión de JWT, carga de perfil y acceso a `/app` | Aprobado |
| **QA-02** | Autenticación | Login con contraseña incorrecta | HTTP `401 Unauthorized` y mensaje claro en UI sin filtrar detalles internos | Aprobado |
| **QA-03** | Seguridad | Primer acceso con contraseña temporal (`must_change_password`) | Redirección/bloqueo hasta definir nueva contraseña segura | Aprobado |
| **QA-04** | Tickets | Creación de ticket asociado a un equipo y técnico | Registro persistido en PostgreSQL y visible en tabla/cards | Aprobado |
| **QA-05** | Tickets | Filtrado por estado, prioridad y búsqueda por texto | Actualización inmediata del listado según criterios combinados | Aprobado |
| **QA-06** | Tickets | Transición de estado (`open` → `in_progress` → `resolved`) | Actualización optimista/refrescada y persistencia tras recarga | Aprobado |
| **QA-07** | Equipos | Registro de equipo con número de serie duplicado | Rechazo controlado por el backend (`409 Conflict`) mostrado en formulario | Aprobado |
| **QA-08** | Clientes | Edición y eliminación de cliente sin dependencias activas | Persistencia correcta en base de datos y actualización de la vista | Aprobado |
| **QA-09** | Integración | Verificación de salud API + BD desde el dashboard | Indicador visual `API OK · BD connected` activo en consola | Aprobado |
| **QA-10** | Seguridad / Swagger | Revisión de superficie pública y documentación OpenAPI | Sin credenciales quemadas en UI ni en ejemplos públicos de Swagger | Aprobado |

---

## 3. Verificación Técnica de Build y Calidad

- **Linter:** `npm run lint` (`oxlint`) sin errores ni advertencias bloqueantes.
- **Tipado y empaquetado:** `npm run build` (`tsc -b && vite build`) exitoso.
- **Despliegue continuo:** Pipeline en GitHub Actions desplegando en Firebase Hosting con certificado SSL administrado para `esmsoluciones.lat`.
