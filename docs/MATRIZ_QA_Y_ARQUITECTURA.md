# Documentación de Aseguramiento de Calidad (QA) y Arquitectura — ESM Soluciones

## Alcance Funcional Validado
- **Portal Público (`/`):** Captación comercial y presentación de servicios TI.
- **Autenticación (`/portal`):** Control de acceso mediante JWT Bearer y roles (`ADMIN` / `TECNICO`).
- **Gestión Operativa:** Ciclo de vida CRUD sobre clientes, inventario de equipos y órdenes de mantenimiento.

## Matriz de Validación de Endpoints (`/api/v1`)

| ID | Método y Endpoint | Rol / Auth | Escenario Validado | HTTP | Estado |
| :--- | :--- | :--- | :--- | :---: | :---: |
| QA-01 | `GET /api/v1/health` | Público | Disponibilidad de API y conexión SQL a Neon | 200 | PASS |
| QA-02 | `GET /api/v1/clients` | Sin token | Rechazo de acceso sin cabecera Bearer JWT | 401 | PASS |
| QA-03 | `POST /api/v1/auth/login` | Público | Rechazo de credenciales inválidas | 401 | PASS |
| QA-04 | `POST /api/v1/auth/login` | TECNICO | Autenticación exitosa y emisión de JWT | 200 | PASS |
| QA-05 | `DELETE /api/v1/clients/1` | TECNICO | Restricción RBAC para eliminación | 403 | PASS |
| QA-06 | `POST /api/v1/clients` | ADMIN | Creación de cliente con correo único | 201 | PASS |
| QA-07 | `POST /api/v1/clients` | ADMIN | Prevención de duplicidad de correo | 409 | PASS |
| QA-08 | `GET /api/v1/clients/9999` | ADMIN | Manejo de recurso inexistente | 404 | PASS |
| QA-09 | `PATCH /api/v1/tickets/{id}` | ADMIN | Bloqueo de transición inválida (`CERRADO` -> `ABIERTO`) | 422 | PASS |
| QA-10 | `DELETE /api/v1/clients/{id}` | ADMIN | Eliminación autorizada por administrador | 204 | PASS |
