# ESM Soluciones — Portal Web y Consola Help Desk

Aplicación web de **ESM Soluciones** desarrollada con **React 19 + TypeScript + Vite**, estilizada bajo los lineamientos de **Material Design 3** y arquitectura CSS **BEM** (`tokens.css`, `layout.css`, `components.css`), desplegada en **Firebase Hosting** con dominio personalizado y SSL.

- **Sitio en producción:** https://esmsoluciones.lat
- **API Backend (Swagger / OpenAPI):** https://api.esmsoluciones.lat/docs
- **Repositorio Frontend:** https://github.com/ejsalasdev/cun-web-helpdesk-front
- **Repositorio Backend:** https://github.com/ejsalasdev/cun-web-helpdesk-back

---

## Arquitectura Frontend

El proyecto separa la landing corporativa pública del portal operativo de Help Desk (protegido por autenticación JWT y control de acceso por rol):

- **Landing pública (`/`):** Presentación corporativa de ESM Soluciones, catálogo de servicios TI, cobertura y acceso al portal.
- **Consola Help Desk (`/app/*`):**
  - **Resumen (`/app`):** Métricas operativas, estado de salud de la API/BD y tickets recientes.
  - **Tickets (`/app/tickets`):** CRUD completo, filtros por estado/prioridad, búsqueda en vivo y cambio rápido de estado.
  - **Equipos (`/app/equipments`):** Inventario de hardware por cliente y número de serie.
  - **Clientes (`/app/clients`):** Directorio de clientes corporativos y contacto.
- **Autenticación (`/login`):** Inicio de sesión con JWT emitido por FastAPI, manejo de contraseña temporal obligatoria (`must_change_password`) y roles (`admin`, `technician`).

### Sistema de Diseño (Material Design 3 + BEM)

| Capa | Archivo | Responsabilidad |
| :--- | :--- | :--- |
| **Tokens** | `src/styles/tokens.css` | Paleta M3, tipografía, radios, elevaciones y espaciado |
| **Layout** | `src/styles/layout.css` | Shell responsivo, topbar, rail/drawer lateral y grillas |
| **Componentes** | `src/styles/components.css` | Clases BEM (`.m3-btn`, `.m3-card`, `.m3-field`, `.m3-table`, `.m3-chip`) |

---

## Desarrollo Local

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar variable de entorno (opcional; por defecto apunta a localhost o API configurada)
cp .env.example .env

# 3. Iniciar servidor de desarrollo
npm run dev
```

### Scripts disponibles

| Comando | Descripción |
| :--- | :--- |
| `npm run dev` | Levanta el servidor Vite con HMR |
| `npm run lint` | Ejecuta **Oxlint** sobre el código fuente |
| `npm run build` | Verifica tipos con `tsc -b` y genera el bundle en `dist/` |
| `npm run preview` | Previsualiza el build de producción localmente |

---

## CI/CD y Despliegue

Cada push a `main` ejecuta automáticamente el workflow `.github/workflows/frontend-cicd.yml`:

1. **CI:** Instalación limpia (`npm ci`), análisis estático (`npm run lint`) y compilación (`npm run build`).
2. **CD:** Despliegue automático a **Firebase Hosting** (`cun-helpdesk-api-517301` → `https://esmsoluciones.lat`).

---

## Documentación Complementaria

- [Matriz de QA y Arquitectura](docs/MATRIZ_QA_Y_ARQUITECTURA.md)
- [Validación Responsiva y UX](docs/VALIDACION_RESPONSIVA_UX.md)
