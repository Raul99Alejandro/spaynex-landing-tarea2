import type { CSSProperties } from 'react';

interface Settlement {
  lane: string;
  amount: string;
  asset: string;
  latency: string;
  hash: string;
  delay: string;
}

const SETTLEMENTS: Settlement[] = [
  { lane: 'MX → US', amount: '2,500.00', asset: 'USDC', latency: '1.8s', hash: '0x9f3a…c41d', delay: '0s' },
  { lane: 'BR → PT', amount: '18,420.00', asset: 'EURC', latency: '2.1s', hash: '0x71be…0a92', delay: '1.2s' },
  { lane: 'SG → AE', amount: '7,900.00', asset: 'USDT', latency: '1.6s', hash: '0xc4d2…ff08', delay: '2.4s' },
  { lane: 'US → MX', amount: '960.00', asset: 'USDC', latency: '1.9s', hash: '0x2a55…7b13', delay: '3.6s' },
  { lane: 'GB → NG', amount: '4,310.00', asset: 'USDC', latency: '2.0s', hash: '0x8ef0…d6a7', delay: '4.8s' },
];

export function SettlementLedger() {
  return (
    <div className="ledger">
      <div
        className="ledger__viz"
        role="img"
        aria-label="Panel de liquidaciones en vivo: pagos transfronterizos que pasan de pendiente a liquidado en menos de dos segundos."
      >
        <div className="ledger__head" aria-hidden="true">
          <span className="ledger__dot" />
          <span className="ledger__title">Liquidaciones en vivo</span>
          <span className="ledger__net">base · mainnet</span>
        </div>

        <ul className="ledger__rows" aria-hidden="true">
          {SETTLEMENTS.map((item) => {
            const delay = { '--d': item.delay } as CSSProperties;
            return (
              <li className="row" key={item.hash} style={delay}>
                <div className="row__top">
                  <span className="row__lane">{item.lane}</span>
                  <span className="row__amt">
                    {item.amount} <span className="row__asset">{item.asset}</span>
                  </span>
                </div>
                <div className="row__track">
                  <span className="row__fill" style={delay} />
                </div>
                <div className="row__bottom">
                  <span className="row__status">
                    <span className="status status--pending" style={delay}>
                      Pendiente
                    </span>
                    <span className="status status--settled" style={delay}>
                      Liquidado · {item.latency}
                    </span>
                  </span>
                  <span className="row__hash" style={delay}>
                    {item.hash}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <p className="ledger__foot">Cada fila es una operación finalizada on-chain, con su comprobante.</p>
    </div>
  );
}
