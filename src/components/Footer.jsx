import { SOURCES } from '../data/content.js';

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <p>Concept website prepared for Raftaar and his team. Not yet official. Sample copy, demo tour dates, concept merch and placeholder email addresses are marked and should be replaced.</p>
        <p className="mono"><a href="#hero">Home</a> · <a href="#story">The Story</a> · <a href="#archive">Music</a> · <a href="#book">Book</a></p>
        <p className="mono">Sources</p>
        <ul>
          {SOURCES.map(([name, href]) => (
            <li key={name}><a href={href} target="_blank" rel="noopener noreferrer">{name}</a></li>
          ))}
        </ul>
        <p>The Sound button plays an original lo-fi beat synthesised in your browser. It is not a recording by Raftaar. Photographs and video clips were supplied by the site creator; credits and permissions are to be confirmed. Album cover artwork belongs to Raftaar and the respective labels (Zee Music Co., Kalamkaar) and is shown for editorial reference. No audio or lyrics are used. Timeline dates follow the cited sources.</p>
        <a className="top mono" href="#hero">Back to top ↑</a>
      </div>
    </footer>
  );
}
