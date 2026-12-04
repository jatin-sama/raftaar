import { useEffect, useRef, useState } from 'react';
import Viewfinder from './Viewfinder.jsx';

const pad = (n) => String(n).padStart(2, '0');

/** Full-screen concept disclaimer. Visitors must accept it before entering. */
export default function IntroGate({ onEnter }) {
  const [out, setOut] = useState(false);
  const [time, setTime] = useState('00:00:00');
  const button = useRef(null);

  useEffect(() => {
    const { documentElement: html, body } = document;
    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    button.current?.focus({ preventScroll: true });
    return () => {
      html.style.overflow = '';
      body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const t = (now - start) / 1000;
      setTime(`00:${pad(Math.floor(t) % 60)}:${pad(Math.floor((t % 1) * 30))}`);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const enter = () => {
    setOut(true);
    window.setTimeout(onEnter, 800);
  };

  return (
    <div id="intro" className={out ? 'out' : ''} role="dialog" aria-modal="true" aria-labelledby="in-h">
      <Viewfinder time={time}><span className="t3">28.61°N 77.21°E · DELHI</span></Viewfinder>
      <div className="in-gate" id="in-gate">
        <p className="mono">Before you enter</p>
        <h2 id="in-h">Concept showcase only</h2>
        <p>This website is a design concept made for visualization and presentation purposes only. It is not the official website of Raftaar and has not been approved by Raftaar, Kalamkaar or their teams.</p>
        <ul>
          <li>Tour dates, store items, prices and contact addresses are placeholders.</li>
          <li>Forms open your email app and do not store any data.</li>
          <li>Photos, video and artwork were supplied by the creator; credits and permissions are to be confirmed.</li>
          <li>Facts come from the public sources listed in the footer.</li>
        </ul>
        <button ref={button} className="fbtn" id="in-go" type="button" onClick={enter}>I understand, enter the concept →</button>
      </div>
    </div>
  );
}
