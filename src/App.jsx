import { useRef, useState } from 'react';
import Home from './pages/Home.jsx';
import Story from './pages/Story.jsx';
import Nav from './components/Nav.jsx';
import Footer from './components/Footer.jsx';
import IntroGate from './components/IntroGate.jsx';
import SoundToggle from './components/SoundToggle.jsx';
import SvgDefs from './components/SvgDefs.jsx';
import { useHashRoute } from './hooks/useHashRoute.js';
import { useReveal } from './hooks/useReveal.js';
import { useScrollEffects } from './hooks/useScrollEffects.js';
import { useReducedMotion } from './hooks/useMedia.js';

const SIDE_TEXT = 'RAFTAAR ✕ DILIN NAIR ✕ 16.11.1988 ✕ TRIVANDRUM → DELHI';

export default function App() {
  const [entered, setEntered] = useState(false);
  const view = useHashRoute();
  const reduced = useReducedMotion();
  const bar = useRef(null);
  useReveal(view);
  useScrollEffects(bar, reduced);

  const skip = (event) => {
    event.preventDefault();
    document.getElementById('main')?.focus();
  };

  return (
    <>
      {!entered && <IntroGate onEnter={() => setEntered(true)} />}
      <SvgDefs />
      <a className="skip" href="#main" onClick={skip}>Skip to content</a>
      <div id="bar" ref={bar} />
      <SoundToggle />
      <div className="side" aria-hidden="true">{SIDE_TEXT}</div>
      <Nav view={view} />
      {view === 'story' ? <Story reduced={reduced} /> : <Home reduced={reduced} />}
      <Footer />
    </>
  );
}
