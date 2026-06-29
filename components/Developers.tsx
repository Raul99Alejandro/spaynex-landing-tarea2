export function Developers() {
  return (
    <section className="section" id="desarrolladores">
      <div className="wrap">
        <div className="dev__grid">
          <div>
            <p className="eyebrow">Para desarrolladores</p>
            <h2 className="section__title">Firma, liquida y comprueba en una llamada.</h2>
            <p className="section__lede">
              Un SDK en TypeScript que esconde la complejidad de la cadena. Conecta la wallet, crea
              la liquidación y espera el comprobante; nosotros nos encargamos del resto.
            </p>
          </div>

          <div className="code">
            <div className="code__bar" aria-hidden="true">
              <i />
              <i />
              <i />
              <span className="code__file">settlement.ts</span>
            </div>
            <pre>
              <code>
                <span className="tok-com">{'// firma EIP-4361'}</span>
                {'\n'}
                <span className="tok-key">const</span> {'{ token } = '}
                <span className="tok-key">await</span> spaynex.<span className="tok-fn">connect</span>(wallet);
                {'\n\n'}
                <span className="tok-key">const</span> tx = <span className="tok-key">await</span>{' '}
                spaynex.settlements.<span className="tok-fn">create</span>({'{'}
                {'\n'}
                {'  '}amount: <span className="tok-str">&quot;2500.00&quot;</span>,{'\n'}
                {'  '}asset: <span className="tok-str">&quot;USDC&quot;</span>,{'\n'}
                {'  '}to: <span className="tok-str">&quot;0x9f3a…c41d&quot;</span>,{'   '}
                <span className="tok-com">{'// destinatario'}</span>
                {'\n'}
                {'  '}network: <span className="tok-str">&quot;base&quot;</span>,{'\n'}
                {'}'});
                {'\n\n'}
                <span className="tok-key">await</span> tx.<span className="tok-fn">finalized</span>();{'        '}
                <span className="tok-com">{'// ~1.8s'}</span>
                {'\n'}
                console.<span className="tok-fn">log</span>(tx.hash);
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
