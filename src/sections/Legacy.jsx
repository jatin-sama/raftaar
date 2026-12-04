import { Barcode } from '../components/Decor.jsx';

const link = { color: 'var(--yel)' };

export default function Legacy() {
  return (
    <section className="s" id="legacy">
      <div className="wrap">
        <p className="mono rv">Chapter 04</p>
        <h2 className="rv">The story doesn’t end here.</h2>
        <p className="q rv">Some people make music. Some people create moments. And some leave a mark that continues beyond the sound.</p>
        <p className="mono rv" style={{ margin: '0 0 18px' }}>
          <a href="#hero" style={link}>← Back to home</a> · <a href="#book" style={link}>Book Raftaar →</a>
        </p>
        <Barcode />
        <p className="mono rv" style={{ margin: 0 }}>RFT · 16 11 1988 · CONCEPT</p>
        <p className="cr rv">Concept website prepared for Raftaar and his team by a fan and web designer. Not yet official. Demo dates, concept merch and placeholder email addresses should be replaced; forms open your email app and store nothing.</p>
      </div>
    </section>
  );
}
