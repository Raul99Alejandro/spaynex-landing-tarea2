'use client';

import { useState } from 'react';

interface NavItem {
  label: string;
  href: string;
}

export function MobileNav({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="menu">
      <button
        type="button"
        className="menu__btn"
        aria-expanded={open}
        aria-controls="menu-movil"
        aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
        onClick={() => setOpen((value) => !value)}
      >
        <span />
        <span />
        <span />
      </button>
      <nav id="menu-movil" className="menu__panel" aria-label="Navegación" hidden={!open}>
        {items.map((item) => (
          <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
            {item.label}
          </a>
        ))}
        <a href="#acceso" className="btn btn--solid" onClick={() => setOpen(false)}>
          Solicitar acceso
        </a>
      </nav>
    </div>
  );
}
