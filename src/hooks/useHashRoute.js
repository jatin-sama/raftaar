import { useEffect, useState } from 'react';

// Two "pages" share one URL space. These hashes belong to the Story page.
const STORY_IDS = ['story', 'origin', 'evolution', 'impact', 'legacy'];
const read = () => decodeURIComponent(window.location.hash.slice(1));

export function useHashRoute() {
  const [hash, setHash] = useState(read);

  useEffect(() => {
    const onChange = () => setHash(read());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  const view = STORY_IDS.includes(hash) ? 'story' : 'home';

  useEffect(() => {
    document.title = view === 'story' ? 'The Story — RAFTAAR (concept)' : 'RAFTAAR — Official Home (concept)';
    const frame = requestAnimationFrame(() => {
      const el = hash && document.getElementById(hash);
      if (el && hash !== 'story') el.scrollIntoView();
      else window.scrollTo(0, 0);
    });
    return () => cancelAnimationFrame(frame);
  }, [hash, view]);

  return view;
}
