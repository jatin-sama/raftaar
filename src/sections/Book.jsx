import { CONTACT } from '../data/content.js';
import { LineHeading, MailForm } from '../components/Ui.jsx';

const TYPES = ['Live show', 'Brand partnership', 'Feature / collaboration', 'Media / interview', 'Press assets', 'Other'];

export default function Book() {
  return (
    <section className="s" id="book">
      <div className="wrap reel">
        <div>
          <p className="mono rv">Chapter 07</p>
          <LineHeading lines={['Let’s', <em>talk.</em>]} />
          <p className="rv" style={{ maxWidth: '28em', color: '#d6d1c5' }}>Shows, brand partnerships, features, hosting and media. Tell the team what you have in mind.</p>
        </div>
        <div>
          <MailForm to={CONTACT.booking} subject="Booking enquiry" className="f rv">
            <label>Enquiry type<select name="Type">{TYPES.map((t) => <option key={t}>{t}</option>)}</select></label>
            <div className="f2">
              <label>Name<input name="Name" required /></label>
              <label>Company<input name="Company" /></label>
            </div>
            <div className="f2">
              <label>Email<input name="Email" type="email" required /></label>
              <label>Date<input name="Date" type="date" /></label>
            </div>
            <label>Details<textarea name="Details" /></label>
            <button className="fbtn" type="submit">Send enquiry</button>
          </MailForm>
        </div>
      </div>
    </section>
  );
}
