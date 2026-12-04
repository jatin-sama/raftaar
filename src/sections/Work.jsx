import { WORK } from '../data/content.js';
import { LineHeading } from '../components/Ui.jsx';

export default function Work() {
  return (
    <section className="s torn" id="dim" style={{ background: 'var(--char)' }}>
      <div className="wrap">
        <p className="mono rv">Chapter 05</p>
        <LineHeading lines={['Work with', <em>Raftaar.</em>]} />
        {WORK.map((item) => (
          <details key={item.n} style={{ '--c': item.color }}>
            <summary><small>{item.n}</small>{item.title}</summary>
            <p>{item.body} <a className="ln2" href={item.href}>{item.cta}</a></p>
          </details>
        ))}
      </div>
    </section>
  );
}
