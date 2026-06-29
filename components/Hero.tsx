import { SettlementLedger } from './SettlementLedger';

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <div className="hero__grid">
          <div className="hero__copy">
            <p className="eyebrow rise rise-1">Infraestructura de liquidación on-chain</p>
            <h1 className="hero__title rise rise-2">
              Liquida pagos transfronterizos en <span className="hl">segundos</span>, no en días.
            </h1>
            <p className="hero__lede rise rise-3">
              SPAYNEX mueve y finaliza pagos en stablecoins sobre redes EVM. Sin bancos
              corresponsales, sin esperas de tres días y con prueba criptográfica de cada
              liquidación.
            </p>
            <div className="hero__actions rise rise-4">
              <a href="#acceso" className="btn btn--solid">
                Solicitar acceso
              </a>
              <a href="#desarrolladores" className="btn btn--ghost">
                Ver documentación
              </a>
            </div>
            <p className="hero__trust rise rise-5">
              USDC · USDT · EURC&nbsp;&nbsp;|&nbsp;&nbsp;Redes EVM&nbsp;&nbsp;|&nbsp;&nbsp;Inicio de
              sesión con tu wallet
            </p>
          </div>

          <div className="hero__panel rise rise-4">
            <SettlementLedger />
          </div>
        </div>

        <div className="rail" aria-hidden="true">
          <span className="rail__node" />
        </div>
      </div>
    </section>
  );
}
