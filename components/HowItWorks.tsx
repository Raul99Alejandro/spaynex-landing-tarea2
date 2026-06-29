const STEPS = [
  {
    num: '01',
    title: 'Inicia',
    text: 'El pagador autoriza la operación firmando con su wallet (EIP-4361). Sin contraseñas.',
    when: 'instantáneo',
  },
  {
    num: '02',
    title: 'Verifica',
    text: 'SPAYNEX valida fondos, divisa y reglas de cumplimiento en tiempo real.',
    when: '~300 ms',
  },
  {
    num: '03',
    title: 'Liquida',
    text: 'La transferencia se ejecuta on-chain en la red elegida.',
    when: '~1.5 s',
  },
  {
    num: '04',
    title: 'Finaliza',
    text: 'Cada parte recibe el comprobante con el hash de la transacción.',
    when: 'confirmado',
  },
];

export function HowItWorks() {
  return (
    <section className="section" id="como-funciona">
      <div className="wrap">
        <div className="section__head">
          <p className="eyebrow">Cómo funciona</p>
          <h2 className="section__title">El ciclo de una liquidación.</h2>
          <p className="section__lede">
            Cuatro pasos, de la firma al comprobante. Los tiempos son la mediana observada en
            condiciones normales de red.
          </p>
        </div>

        <div className="steps">
          {STEPS.map((step) => (
            <div className="step" key={step.num}>
              <span className="step__num">{step.num}</span>
              <div className="step__bar" aria-hidden="true" />
              <h3 className="step__title">{step.title}</h3>
              <p className="step__text">{step.text}</p>
              <span className="step__when">{step.when}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
