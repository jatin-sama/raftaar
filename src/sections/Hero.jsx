import { useRef } from 'react';
import { A } from '../data/assets.js';
import { useAutoplayInView } from '../hooks/useMedia.js';
import Viewfinder from '../components/Viewfinder.jsx';
import VinylCanvas from '../components/VinylCanvas.jsx';
import { ListenButtons } from '../components/Ui.jsx';

const DRIPS = [['M28 0v30', 7], ['M92 0v52', 6], ['M168 0v22', 8], ['M236 0v44', 6], ['M308 0v28', 7], ['M372 0v56', 6]];

export default function Hero({ reduced }) {
  const video = useRef(null);
  useAutoplayInView(video, { disabled: reduced });

  return (
    <header id="hero">
      <video
        className="hv"
        id="v1"
        ref={video}
        src={A.heroVideo}
        poster={A.heroPoster}
        muted
        loop
        playsInline
        preload="auto"
        aria-label="Looping style clip: a man in a black outfit, dark sunglasses, silver chain and rings, supplied by the site creator"
      />
      <Viewfinder videoRef={video}>
        <span className="t3">28.61°N 77.21°E</span>
        <span className="t4">DELHI ✕ KERALA</span>
      </Viewfinder>
      <VinylCanvas reduced={reduced} />
      <p className="stick">Official home ✕ Concept for Raftaar</p>
      <div className="tagw">
        <h1><span className="ln rv in"><span>RAFTA<em>A</em>R</span></span></h1>
        <svg className="drip" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true">
          {DRIPS.map(([d, w]) => <path key={d} d={d} strokeWidth={w} />)}
        </svg>
      </div>
      <div className="kick rv">Not built to follow.<br /><b>Built to leave a mark.</b></div>
      <p className="rv">The official home of Raftaar (Dilin Nair): story, music, live dates, store, label and bookings in one place.</p>
      <ListenButtons />
      <a className="storylink rv" href="#story">Read the story →</a>
      <a className="scr mono" href="#archive" aria-label="Scroll to the music"><i />Scroll</a>
      <svg className="stamp" viewBox="0 0 120 120" aria-hidden="true">
        <circle cx="60" cy="60" r="56" fill="#0A0A0Bd0" stroke="#FFD60A" strokeWidth="3" />
        <text><textPath href="#cp">OFFICIAL HOME ✕ CONCEPT ✕ RAFTAAR ✕ </textPath></text>
        <circle cx="60" cy="60" r="20" fill="#E11D48" />
        <text x="60" y="68" textAnchor="middle" style={{ font: '400 22px Anton, Impact', fill: '#FFD60A', letterSpacing: 0 }}>R</text>
      </svg>
    </header>
  );
}
