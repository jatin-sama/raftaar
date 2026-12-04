import { PRODUCTS } from '../data/content.js';
import { LineHeading } from '../components/Ui.jsx';

export default function Store() {
  return (
    <section className="s" id="store">
      <div className="wrap">
        <p className="mono rv">Chapter 04</p>
        <LineHeading lines={['The', <em>drop.</em>]} />
        <div id="shop">
          {PRODUCTS.map((p) => (
            <figure key={p.name} className={`pd ${p.cls}`}>
              <div className="im"><img alt={p.name} src={p.image} loading="lazy" /></div>
              <figcaption><b>{p.name}</b><span>{p.note}</span><a href="#join-pit">Notify me →</a></figcaption>
            </figure>
          ))}
        </div>
        <p className="mono rv" style={{ marginTop: 18 }}>Concept store. Product images supplied by the site creator; designs are concepts and not yet on sale. Connect Shopify or a merch partner for real products and payments.</p>
      </div>
    </section>
  );
}
