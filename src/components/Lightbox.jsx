import { useEffect } from 'react';

export default function Lightbox({ image, onClose }) {
  useEffect(() => {
    if (!image) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [image, onClose]);

  return (
    <div id="lb" className={image ? 'on' : ''} role="dialog" aria-label="Enlarged photo" onClick={onClose}>
      {image && <img src={image.src} alt={image.alt} />}
    </div>
  );
}
