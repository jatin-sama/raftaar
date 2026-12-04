import { CONTACT } from '../data/content.js';
import { LineHeading, MailForm } from '../components/Ui.jsx';

export default function Label() {
  return (
    <section className="s" id="label" style={{ background: 'var(--char)' }}>
      <div className="wrap reel">
        <div>
          <p className="mono rv">Chapter 06</p>
          <LineHeading lines={['Kalamkaar.', <em>Send it in.</em>]} />
          <p className="rv" style={{ maxWidth: '30em', color: '#d6d1c5' }}>Founded in 2017, Kalamkaar is Raftaar’s label, built to back independent Indian hip-hop. Got something that should be heard? Share a link and a few words about you.</p>
        </div>
        <div>
          <MailForm to={CONTACT.demos} subject="Demo submission" className="f rv">
            <div className="f2">
              <label>Name<input name="Name" required /></label>
              <label>City<input name="City" /></label>
            </div>
            <label>Link to your track<input name="Track link" type="url" placeholder="https://" required /></label>
            <label>About you<textarea name="About" /></label>
            <button className="fbtn" type="submit">Send demo</button>
          </MailForm>
        </div>
      </div>
    </section>
  );
}
