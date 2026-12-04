import { useRef, useState } from 'react';
import { TIMELINE } from '../data/content.js';
import GenerativeArt from '../components/GenerativeArt.jsx';
import { LineHeading } from '../components/Ui.jsx';

const CAPTION = { cover: 'Official cover art', photo: 'Photo supplied by the site creator' };
const photoStyle = { display: 'block', width: '100%', aspectRatio: '1', objectFit: 'cover', objectPosition: '50% 38%' };

export default function Timeline({ reduced }) {
  const [current, setCurrent] = useState(0);
  const tabs = useRef([]);
  const item = TIMELINE[current];

  const go = (index, focus = false) => {
    const next = (index + TIMELINE.length) % TIMELINE.length;
    setCurrent(next);
    if (!focus) return;
    requestAnimationFrame(() => {
      const tab = tabs.current[next];
      tab?.focus();
      tab?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: reduced ? 'auto' : 'smooth' });
    });
  };

  const onKeyDown = (event) => {
    if (event.key === 'ArrowRight') go(current + 1, true);
    if (event.key === 'ArrowLeft') go(current - 1, true);
  };

  return (
    <section className="s torn" id="evolution" style={{ background: 'var(--char)' }}>
      <div className="wrap">
        <p className="mono rv">Chapter 02</p>
        <p className="mono rv coord">28.6139°N 77.2090°E · Delhi</p>
        <LineHeading lines={['The years that', <>built the <em>sound.</em></>]} />
        <div id="tl-wrap">
          <div id="yrs" role="tablist" aria-label="Career timeline years" onKeyDown={onKeyDown}>
            {TIMELINE.map((t, i) => (
              <button key={t.year} ref={(el) => { tabs.current[i] = el; }} role="tab" aria-selected={i === current} tabIndex={i === current ? 0 : -1} onClick={() => go(i)}>{t.year}</button>
            ))}
          </div>
          {/* key restarts the slide-in animation on every change */}
          <div id="pan" key={current} className={reduced ? '' : 'sw'} role="tabpanel" aria-live="polite">
            <div className="art" aria-hidden="true">
              {item.image ? <img alt="" src={item.image} style={photoStyle} /> : <GenerativeArt seed={current} />}
              <small>{CAPTION[item.kind] ?? 'Generative artwork'}</small>
            </div>
            <span className="mono">{item.year}</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            <p className="src">Source: {item.source}</p>
            <div className="nx">
              <button type="button" aria-label="Previous year" onClick={() => go(current - 1)}>←</button>
              <button type="button" aria-label="Next year" onClick={() => go(current + 1)}>→</button>
            </div>
            <div className="yr" aria-hidden="true">{item.year.slice(0, 4)}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
