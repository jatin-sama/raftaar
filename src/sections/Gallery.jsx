import { useState } from 'react';
import { GALLERY } from '../data/content.js';
import Lightbox from '../components/Lightbox.jsx';
import { LineHeading } from '../components/Ui.jsx';

export default function Gallery() {
  const [open, setOpen] = useState(null);
  const onKeyDown = (event, photo) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setOpen(photo);
    }
  };

  return (
    <section className="s" id="frames">
      <div className="wrap">
        <p className="mono rv">Chapter 03</p>
        <LineHeading lines={['Frames from', <>the <em>run.</em></>]} />
        <div className="gal">
          {GALLERY.map((photo) => (
            <figure key={photo.cls} className={`${photo.cls} rv`} tabIndex={0} role="button" aria-label={photo.label} onClick={() => setOpen(photo)} onKeyDown={(e) => onKeyDown(e, photo)}>
              <div className="im"><img src={photo.src} alt={photo.alt} loading="lazy" /></div>
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
        <p className="mono rv" style={{ marginTop: 30 }}>Photographs supplied by the site creator. Photographers, credits and permissions to be confirmed.</p>
      </div>
      <Lightbox image={open} onClose={() => setOpen(null)} />
    </section>
  );
}
