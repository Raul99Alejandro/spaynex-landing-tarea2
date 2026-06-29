import type { ReactNode } from 'react';

interface Feature {
  title: string;
  text: string;
  icon: ReactNode;
}

const FEATURES: Feature[] = [
  {
    title: 'Liquidación instantánea',
    text: 'Finalidad en segundos sobre redes EVM, no en días hábiles.',
    icon: (
      <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    ),
  },
  {
    title: 'Multi-stablecoin',
    text: 'USDC, USDT y EURC, con conversión de divisa integrada.',
    icon: (
      <>
        <ellipse cx="9" cy="7" rx="6" ry="2.6" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M3 7v5c0 1.4 2.7 2.6 6 2.6" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <ellipse cx="15" cy="14" rx="6" ry="2.6" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M9 14v3c0 1.4 2.7 2.6 6 2.6s6-1.2 6-2.6v-3" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </>
    ),
  },
  {
    title: 'Prueba on-chain',
    text: 'Cada pago deja un comprobante verificable: monto, partes y hash.',
    icon: (
      <>
        <path d="M12 2 4 5v6c0 5 3.4 8.5 8 11 4.6-2.5 8-6 8-11V5l-8-3Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="m8.5 11.5 2.5 2.5 4.5-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  {
    title: 'Acceso por wallet',
    text: 'Inicio de sesión con firma y permisos por rol, sin contraseñas.',
    icon: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="3" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M3 9h18" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="16.5" cy="14" r="1.4" fill="currentColor" />
      </>
    ),
  },
];

export function Features() {
  return (
    <section className="section" id="producto">
      <div className="wrap">
        <div className="section__head">
          <p className="eyebrow">El producto</p>
          <h2 className="section__title">Una sola red para mover, liquidar y comprobar.</h2>
          <p className="section__lede">
            Todo lo que necesita un equipo de finanzas y un equipo de ingeniería para llevar el
            dinero del punto A al punto B, con la certeza de la cadena.
          </p>
        </div>

        <div className="features__grid">
          {FEATURES.map((feature) => (
            <article className="feature" key={feature.title}>
              <span className="feature__icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24">
                  {feature.icon}
                </svg>
              </span>
              <h3 className="feature__title">{feature.title}</h3>
              <p className="feature__text">{feature.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
