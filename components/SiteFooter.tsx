import { Wordmark } from './Wordmark';

const COLUMNS = [
  {
    heading: 'Producto',
    links: [
      { label: 'Liquidación instantánea', href: '#producto' },
      { label: 'Cómo funciona', href: '#como-funciona' },
      { label: 'Métricas', href: '#metricas' },
    ],
  },
  {
    heading: 'Desarrolladores',
    links: [
      { label: 'SDK y documentación', href: '#desarrolladores' },
      { label: 'Solicitar acceso', href: '#acceso' },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__grid">
          <div>
            <Wordmark />
            <p className="footer__tag">
              Infraestructura de liquidación de pagos transfronterizos sobre redes EVM.
            </p>
          </div>

          <nav className="footer__cols" aria-label="Enlaces del pie de página">
            {COLUMNS.map((column) => (
              <div key={column.heading}>
                <p className="footer__h">{column.heading}</p>
                {column.links.map((link) => (
                  <a key={link.label} href={link.href} className="footer__link">
                    {link.label}
                  </a>
                ))}
              </div>
            ))}
          </nav>
        </div>

        <div className="footer__base">
          <span>© 2026 SPAYNEX</span>
          <span>Proyecto de demostración · Raúl Aquino</span>
        </div>
      </div>
    </footer>
  );
}
