import Origin from '../sections/Origin.jsx';
import Timeline from '../sections/Timeline.jsx';
import Press from '../sections/Press.jsx';
import Legacy from '../sections/Legacy.jsx';
import { Wave } from '../components/Decor.jsx';

const LINK = { color: 'var(--yel)' };

export default function Story({ reduced }) {
  return (
    <div id="story">
      <header className="sh">
        <div className="wrap">
          <p className="mono">Raftaar · Dilin Nair</p>
          <h1>STORY</h1>
          <p className="lead" style={{ maxWidth: '32em', color: '#d6d1c5' }}>Where he comes from, how the name was made and the facts behind it. Origin, timeline, press kit and what comes next, all in one place.</p>
          <p className="mono"><a href="#hero" style={LINK}>← Back to home</a></p>
        </div>
      </header>
      <nav className="subn" aria-label="Story sections">
        <a href="#origin">01 Artist</a>
        <a href="#evolution">02 Journey</a>
        <a href="#impact">03 Press</a>
        <a href="#legacy">04 Legacy</a>
      </nav>
      <main id="main" tabIndex={-1}>
        <Origin />
        <Timeline reduced={reduced} />
        <Wave n={1} />
        <Press />
        <Legacy />
      </main>
    </div>
  );
}
