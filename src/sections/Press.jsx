import { useRef, useState } from 'react';
import { BIO, FACTS, HIGHLIGHTS } from '../data/content.js';
import { LineHeading } from '../components/Ui.jsx';

export default function Press() {
  const [message, setMessage] = useState('');
  const textarea = useRef(null);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(BIO);
      setMessage('Bio copied.');
    } catch {
      textarea.current?.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch { /* clipboard unavailable */ }
      setMessage(ok ? 'Bio copied.' : 'Press and hold the text to copy.');
    }
  };

  return (
    <section className="s torn" id="impact">
      <div className="wrap">
        <p className="mono rv">Chapter 03</p>
        <LineHeading lines={['Press &', <em>credentials.</em>]} />
        <div className="cols">
          {HIGHLIGHTS.map((h) => (
            <div className="rv" key={h.title}><h3>{h.title}</h3><p>{h.text}</p></div>
          ))}
        </div>
        <div className="map rv">
          <small>Collaborations across India, per Apple Music</small>
          Bangalore <span>Brodha V</span> · Goa <span>Nucleya</span> · Delhi <span>Deep Kalsi, KR$NA</span> · Punjabi scene <span>Swag Mera Desi, All Black</span>
        </div>
        <div className="pk">
          <ul className="facts rv">
            {FACTS.map(([label, value]) => <li key={label}><b>{label}</b>{value}</li>)}
          </ul>
          <div className="rv">
            <p className="mono">Short bio</p>
            <textarea id="bio" ref={textarea} readOnly value={BIO} />
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 12 }}>
              <button className="fbtn" type="button" onClick={copy}>Copy bio</button>
              <a className="fbtn" style={{ background: 'none', color: '#111', border: '1px solid #999', textDecoration: 'none' }} href="#book">Request photos and logos</a>
            </div>
            <div className="st2" role="status" style={{ color: '#8a1230' }}>{message}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
