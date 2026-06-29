import { Wordmark } from './Wordmark';
import { MobileNav } from './MobileNav';

const NAV = [
  { label: 'Producto', href: '#producto' },
  { label: 'Cómo funciona', href: '#como-funciona' },
  { label: 'Métricas', href: '#metricas' },
  { label: 'Desarrolladores', href: '#desarrolladores' },
];

export function SiteHeader() {
  return (
    <header className="header">
      <div className="wrap header__inner">
        <a href="#top" aria-label="SPAYNEX, ir al inicio">
          <Wordmark />
        </a>
        <nav className="header__nav" aria-label="Navegación principal">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className="header__link">
              {item.label}
            </a>
          ))}
        </nav>
        <a href="#acceso" className="btn btn--solid header__cta">
          Solicitar acceso
        </a>
        <MobileNav items={NAV} />
      </div>
    </header>
  );
}
