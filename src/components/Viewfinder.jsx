import { useEffect, useState } from 'react';

const pad = (n) => String(n).padStart(2, '0');

/** Live timecode that follows a <video> element. Isolated so only this span re-renders. */
export function Timecode({ videoRef }) {
  const [tc, setTc] = useState('00:00:00');
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    let raf;
    const update = () => {
      const t = video.currentTime;
      setTc(`${pad(Math.floor(t / 60))}:${pad(Math.floor(t) % 60)}:${pad(Math.floor((t % 1) * 30))}`);
    };
    const loop = () => {
      update();
      if (!video.paused) raf = requestAnimationFrame(loop);
    };
    const onPlay = () => {
      cancelAnimationFrame(raf);
      loop();
    };
    video.addEventListener('play', onPlay);
    video.addEventListener('timeupdate', update);
    return () => {
      cancelAnimationFrame(raf);
      video.removeEventListener('play', onPlay);
      video.removeEventListener('timeupdate', update);
    };
  }, [videoRef]);
  return <span className="t2">{tc}</span>;
}

/** Camera-viewfinder overlay: corner brackets, REC dot and timecode. */
export default function Viewfinder({ variant = 'hud', videoRef, time, children }) {
  return (
    <div className={variant} aria-hidden="true">
      <i className="tl" />
      <i className="tr" />
      <i className="bl" />
      <i className="br" />
      <span className="t1"><b>●</b> REC</span>
      {videoRef ? <Timecode videoRef={videoRef} /> : <span className="t2">{time}</span>}
      {children}
    </div>
  );
}
