import { useRef, useState } from 'react';
import { MUSIC } from '../data/content.js';
import GenerativeArt from '../components/GenerativeArt.jsx';
import { LineHeading, ListenButtons } from '../components/Ui.jsx';

const TABS = Object.keys(MUSIC);
const cover = { display: 'block', width: '100%', height: '100%', objectFit: 'cover' };

export default function Music() {
  const [tab, setTab] = useState(TABS[0]);
  const refs = useRef([]);

  const onKeyDown = (event, index) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    const next = (index + (event.key === 'ArrowRight' ? 1 : -1) + TABS.length) % TABS.length;
    setTab(TABS[next]);
    refs.current[next]?.focus();
  };

  return (
    <section className="s" id="archive">
      <div className="wrap">
        <p className="mono rv">Chapter 01</p>
        <LineHeading lines={['Every track', <>has a <em>story.</em></>]} />
        <div id="tabs" role="tablist" aria-label="Music categories">
          {TABS.map((name, i) => (
            <button key={name} ref={(el) => { refs.current[i] = el; }} role="tab" aria-selected={tab === name} onClick={() => setTab(name)} onKeyDown={(e) => onKeyDown(e, i)}>{name}</button>
          ))}
        </div>
        <div id="list" role="tabpanel">
          {MUSIC[tab].map((row, i) => (
            <div className="track" key={row.title} style={{ '--c': i % 2 ? '#E11D48' : '#FFD60A' }}>
              <span className="mono">{row.year}</span>
              <div><h4>{row.title}</h4><p>{row.note}</p></div>
              <span className="d ar" aria-hidden="true">
                {row.cover ? <img alt="" src={row.cover} style={cover} /> : <GenerativeArt seed={i * 3 + tab.length} />}
              </span>
            </div>
          ))}
        </div>
        <p className="mono" style={{ marginTop: 20 }}>Album covers are the official artwork, shown for editorial reference; the other thumbnails are generative graphics. Streaming buttons open the artist on each service; the site’s Sound button plays an original beat made in your browser, not a Raftaar track.</p>
        <ListenButtons />
      </div>
    </section>
  );
}
