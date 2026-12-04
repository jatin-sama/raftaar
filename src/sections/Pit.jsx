import { MailForm } from '../components/Ui.jsx';

export default function Pit() {
  return (
    <section className="s pit" id="pit">
      <div className="wrap" style={{ textAlign: 'center' }}>
        <p className="mono rv" id="join-pit">Chapter 08 — The Pit</p>
        <h2 className="rv" style={{ marginLeft: 'auto', marginRight: 'auto' }}>Get it first.</h2>
        <p className="rv" style={{ maxWidth: '28em', margin: '0 auto' }}>New releases, tour dates and drops straight to your inbox.</p>
        <MailForm className="jf rv" done="You’re in the Pit. (Demo only: connect an email service to store sign-ups.)">
          <input type="email" name="Email" required placeholder="Your email" aria-label="Email address" />
          <button className="fbtn" type="submit">Join the Pit</button>
        </MailForm>
      </div>
    </section>
  );
}
