import { useRef, useState } from 'react';
import { A } from '../data/assets.js';
import { SHOWS } from '../data/content.js';
import { useAutoplayInView } from '../hooks/useMedia.js';
import Viewfinder from '../components/Viewfinder.jsx';
import { LineHeading } from '../components/Ui.jsx';

export default function Live({ reduced }) {
  const video = useRef(null);
  const [paused, setPaused] = useState(false);
  useAutoplayInView(video, { disabled: reduced, hold: paused });

  return (
    <section className="s live" id="live">
      <div className="bw" aria-hidden="true">LIVE</div>
      <div className="wrap reel rev">
        <div>
          <p className="mono rv">Chapter 02</p>
          <LineHeading lines={['Road to', <em>the stage.</em>]} />
          <p className="rv">Highway lights, festival tents, a wall of raised hands and a roar when the mic goes live. For hip-hop, the concert is where the music stops being a track and becomes a shared moment.</p>
          <div className="rv" style={{ margin: '6px 0 14px' }}>
            {SHOWS.map(({ year, place, tag }) => (
              <div className="rw" key={place}><b>{year}</b><span>{place} <i className="tg">{tag}</i></span></div>
            ))}
          </div>
          <a className="lst" style={{ marginTop: 0 }} href="#join-pit">Get tour alerts</a>
          <p className="mono rv" style={{ marginTop: 18 }}>Demo rows show how dates and ticket links would work. Concert clip supplied by the site creator; event and credit to be confirmed.</p>
        </div>
        <div className="phone">
          <video
            id="v3"
            ref={video}
            src={A.concertVideo}
            poster={A.concertPoster}
            muted
            loop
            playsInline
            preload="none"
            controls={reduced}
            aria-label="Looping concert edit: a highway drive, a festival crowd, a lit stage and a performer on stage with a microphone"
          />
          <Viewfinder variant="hud2" videoRef={video} />
          {!reduced && (
            <button className="pp" type="button" aria-label={paused ? 'Play video' : 'Pause video'} onClick={() => setPaused(!paused)}>{paused ? '▶' : '❚❚'}</button>
          )}
        </div>
      </div>
    </section>
  );
}
