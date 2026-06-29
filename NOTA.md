# Nota de entrega: Tarea 2 (despliegue en Vercel)

La tarea pedía tomar una web sencilla, desplegarla en Vercel dejándola pública, y
entregar la URL en vivo, el repositorio y una nota con la configuración del
despliegue.

En vez de una landing genérica preferí construir una propia con Next.js (App
Router) y TypeScript, con CSS propio y un diseño con identidad: paleta y
tipografías escogidas y un ledger de liquidaciones en vivo como elemento central.
El código está en este repositorio.

URL en vivo: https://spaynex-landing-tarea2.vercel.app

## Configuración del despliegue

| Ajuste | Valor |
|--------|-------|
| Framework | Next.js (autodetectado) |
| Build | `next build` |
| Install | `npm install` |
| Node.js | 22.x |
| Despliegue | `vercel --prod` (CLI), repo conectado para redeploy en cada push a main |

`npm run build` y `npm run lint` pasan en local, y el repo incluye un workflow de
GitHub Actions que corre ambos en cada push. El sitio es responsive, tiene foco de
teclado visible y respeta `prefers-reduced-motion`.

El detalle de diseño y estructura está en el README.
