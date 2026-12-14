# Despliegue (Vercel)

Proyecto Vercel: `quantum-hft-pay-mex` (nombre del repositorio en minúsculas).

## Pasos

1. Importar el repositorio en Vercel (Framework: Next.js; comandos por defecto).
2. Variables de entorno (Project → Settings → Environment Variables):
   - `DATA_ROOM_USER`, `DATA_ROOM_PASSWORD` — habilitan la bóveda del data room.
     Sin ellas, `/data-room/vault` responde 503 (cerrado por defecto).
   - `FORMS_WEBHOOK_URL` — destino de formularios. Sin ella, modo staging:
     los formularios validan y responden pero no guardan ni envían nada.
3. Desplegar. Verificar con la prueba e2e:

```bash
BASE_URL=https://<dominio> node tests/e2e/smoke.mjs
```

## CLI

```bash
npx vercel link --project quantum-hft-pay-mex
npx vercel deploy --prod
```

## Notas

- `robots: noindex` está activo mientras el sitio sea de revisión. Quitar en
  `src/app/layout.tsx` solo tras validar contenido y afirmaciones.
- Cabeceras de seguridad en `next.config.ts` (HSTS, nosniff, frame DENY, etc.).
- El motor C++/Rust no se despliega en Vercel.
- Rotar credenciales de la bóveda si se comparten fuera del círculo previsto.
