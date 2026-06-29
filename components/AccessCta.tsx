'use client';

import { useState, type FormEvent } from 'react';

export function AccessCta() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="section" id="acceso">
      <div className="wrap">
        <div className="cta">
          <p className="eyebrow">Acceso anticipado</p>
          <h2 className="cta__title">Construye sobre la red de liquidación de SPAYNEX.</h2>
          <p className="cta__text">
            Déjanos tu correo y te damos acceso al entorno de pruebas y a la documentación del SDK.
          </p>

          {submitted ? (
            <p className="form__ok" role="status">
              Gracias. Te contactaremos en breve.
            </p>
          ) : (
            <form className="form" onSubmit={handleSubmit}>
              <label htmlFor="email" className="sr-only">
                Correo electrónico
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="tu@empresa.com"
                className="form__input"
                autoComplete="email"
              />
              <button type="submit" className="btn btn--solid">
                Solicitar acceso
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
