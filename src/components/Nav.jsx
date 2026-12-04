import { NAV } from '../data/content.js';
import { useActiveSection } from '../hooks/useActiveSection.js';

const IDS = NAV.map((n) => n.id);

export default function Nav({ view }) {
  const active = useActiveSection(IDS, view);
  return (
    <nav aria-label="Primary">
      <a className="logo" href="#hero">RAFTAAR</a>
      <ul id="nv">
        {NAV.map(({ href, id, label, className = '' }) => (
          <li key={id}>
            <a className={`${className} ${active === id ? 'on' : ''}`.trim()} href={href}>{label}</a>
          </li>
        ))}
      </ul>
      <a className="navbtn" href="#book">Book</a>
    </nav>
  );
}
