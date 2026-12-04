import { useEffect, useRef, useState } from 'react';
import { BeatEngine } from '../lib/beat.js';

export default function SoundToggle() {
  const engine = useRef(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const beat = new BeatEngine();
    engine.current = beat;
    const onVisibility = () => beat.setHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      beat.destroy();
    };
  }, []);

  const toggle = () => {
    if (on) engine.current.stop();
    else engine.current.start();
    setOn(!on);
  };

  return (
    <button className="snd" type="button" aria-pressed={on} aria-label={on ? 'Turn background beat off' : 'Turn background beat on'} onClick={toggle}>
      <span className="eq" aria-hidden="true"><i /><i /><i /><i /></span>
      <span>{on ? 'Sound on' : 'Sound off'}</span>
    </button>
  );
}
