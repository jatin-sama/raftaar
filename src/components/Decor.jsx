import { Fragment } from 'react';
import { FILM_FRAMES, MARQUEE } from '../data/content.js';

export function Ticker() {
  const items = [...MARQUEE, ...MARQUEE];
  return (
    <div className="mq" aria-hidden="true">
      <div>
        {items.map((word, i) => (
          <Fragment key={i}>
            <span>{word}</span>
            <i>✕</i>
          </Fragment>
        ))}
      </div>
    </div>
  );
}

export function Wave({ n = 0 }) {
  return (
    <div className="wave" aria-hidden="true">
      {Array.from({ length: 90 }, (_, i) => {
        const v = Math.abs(Math.sin(i * 0.31 + n) * Math.cos(i * 0.13)) * 0.8 + 0.15;
        return <i key={i} style={{ '--h': `${Math.round(v * 100)}%`, '--d': `-${(i * 47) % 1300}ms` }} />;
      })}
    </div>
  );
}

export function Barcode() {
  return (
    <div className="bc" aria-hidden="true">
      {Array.from({ length: 64 }, (_, i) => (
        <i key={i} style={{ '--w': `${1 + Math.floor(Math.abs(Math.sin(i * 12.9898) * 43758) % 4)}px` }} />
      ))}
    </div>
  );
}

export function FilmStrip() {
  return (
    <div className="film" aria-hidden="true">
      <div id="fs">
        {Array.from({ length: 16 }, (_, k) => {
          const i = k % 8;
          return (
            <figure key={k}>
              <img alt="" loading="lazy" src={FILM_FRAMES[i % FILM_FRAMES.length]} />
              <span>RFT ▸ {String(i + 1).padStart(2, '0')}A</span>
            </figure>
          );
        })}
      </div>
    </div>
  );
}
