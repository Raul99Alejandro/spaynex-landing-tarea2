const METRICS = [
  { key: 'Liquidación (mediana)', value: '1.8', unit: 's' },
  { key: 'Comisión por operación', value: '0.1', unit: '%' },
  { key: 'Disponibilidad del servicio', value: '99.98', unit: '%' },
  { key: 'Corredores de divisas activos', value: '42', unit: '' },
];

export function Metrics() {
  return (
    <section className="section" id="metricas">
      <div className="wrap">
        <div className="section__head">
          <p className="eyebrow">Números</p>
          <h2 className="section__title">Rendimiento, en una sola hoja.</h2>
        </div>

        <div className="metrics">
          {METRICS.map((metric) => (
            <div className="metric" key={metric.key}>
              <span className="metric__key">{metric.key}</span>
              <span className="metric__dots" aria-hidden="true" />
              <span className="metric__val">
                {metric.value}
                {metric.unit && <span className="u">{metric.unit}</span>}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
