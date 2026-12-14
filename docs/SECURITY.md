# Seguridad

| Control | Implementación | Estado |
|---|---|---|
| Cabeceras HTTP | HSTS, X-Content-Type-Options, X-Frame-Options DENY, Referrer-Policy, Permissions-Policy (`next.config.ts`) | Implementado |
| CSP con nonce | — | Pendiente |
| CSRF en formularios | Verificación same-origin (`Origin`/`Host`) en `/api/forms` | Implementado |
| Rate limiting | En memoria por IP (por instancia; no global) | Implementado (básico) |
| Validación de entrada | zod estricto + límite de tamaño + honeypot | Implementado |
| Datos sensibles | Rechazo de patrones de tarjeta, CLABE, contraseñas, credenciales (422) | Implementado |
| Almacenamiento de formularios | Ninguno; webhook opcional; logs sin datos personales | Implementado |
| Data room | Basic Auth en `proxy.ts`, comparación en tiempo constante, cerrado si faltan credenciales, `no-store`, `noindex` | Implementado (básico) |
| SSO / MFA / marcas de agua / registro de acceso | — | Pendiente |
| Secretos | Solo variables de entorno; `.env*` en `.gitignore` | Implementado |
| Dependencias | `npm audit`: 0 vulnerabilidades al 2026-12-14 | Verificado |
| Motor Rust | `#![forbid(unsafe_code)]`, clippy `-D warnings` | Implementado |
| Motor C++ | Pruebas con ASan + UBSan | Implementado |
| Pentest externo, SOC 2, ISO 27001 | — | No realizado |

Ningún control constituye "seguridad absoluta". Reportar vulnerabilidades al
responsable del repositorio por canal privado.

## Roles (objetivo)

| Rol | Acceso |
|---|---|
| Público | Sitio, demos sintéticas |
| Inversionista invitado | Bóveda del data room (credenciales individuales — pendiente; hoy compartidas) |
| Operador | Variables de entorno de Vercel, webhook de formularios |
| Ingeniería | Repositorio, motor; cambios a producción solo con revisión y aprobación |
