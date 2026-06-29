# spaynex-landing

Landing de SPAYNEX, una infraestructura conceptual de liquidación de pagos
transfronterizos on-chain. Hecha con Next.js (App Router) y TypeScript, con CSS
propio (sin framework de utilidades) y desplegada en Vercel.

Demo en vivo: https://spaynex-landing-tarea2.vercel.app

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de producción
npm run lint
```

## Despliegue en Vercel

Es un Next.js estándar, así que Vercel lo detecta sin configuración extra:

| Ajuste | Valor |
|--------|-------|
| Framework | Next.js (autodetectado) |
| Build Command | `next build` |
| Install Command | `npm install` |
| Node.js | 22.x |

Desde la terminal:

```bash
npx vercel        # preview
npx vercel --prod # producción
```

O importando el repo en el panel de Vercel: New Project, Import, seleccionar
`spaynex-landing-tarea2`, Deploy.

## Diseño

La paleta sale de mezclar banca privada con la estética de un protocolo: petróleo
profundo de fondo, latón para el valor ya liquidado y azul señal para lo que sigue
en tránsito, en vez del neón cripto de siempre. Las tipografías son Bricolage
Grotesque para los titulares, Hanken Grotesk para el texto e IBM Plex Mono para los
datos del libro mayor.

El elemento central es un ledger de liquidaciones en vivo: cada fila pasa de
"Pendiente" a "Liquidado" en un par de segundos y deja su hash. Es lo que mejor
resume el producto.

En accesibilidad cuidé el contraste, el foco visible por teclado, el HTML
semántico, un enlace para saltar al contenido y `prefers-reduced-motion` (con
movimiento reducido el ledger se muestra ya finalizado, sin animación).

## Estructura

```
app/
  layout.tsx           tipografías (next/font), metadatos y enlace de salto al contenido
  page.tsx             composición de la página
  globals.css          sistema de diseño, animaciones y responsive
  opengraph-image.tsx  imagen de previsualización al compartir
components/            SiteHeader, MobileNav, Hero, SettlementLedger, Features,
                       HowItWorks, Metrics, Developers, AccessCta, SiteFooter, Wordmark
```
