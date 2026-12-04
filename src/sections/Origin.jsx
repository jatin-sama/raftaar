import { A } from '../data/assets.js';
import { LineHeading } from '../components/Ui.jsx';

export default function Origin() {
  return (
    <section className="s" id="origin">
      <div className="wrap">
        <p className="mono rv">Chapter 01</p>
        <p className="mono rv coord">08.5241°N 76.9366°E · Thiruvananthapuram</p>
        <LineHeading lines={['Every legacy', <>has a <em>beginning.</em></>]} />
        <div className="org">
          <div>
            <p className="big rv" aria-hidden="true">1988</p>
            <figure className="ph rv" tabIndex={0}>
              <img loading="lazy" src={A.originPortrait} alt="Portrait in a brown leather jacket and tinted sunglasses, hands raised in a gesture, supplied by the site creator" />
              <b>Dilin</b>
              <figcaption>Photo supplied by the site creator. Hover or tap for original colours. Rights holder and credit to be confirmed.</figcaption>
            </figure>
          </div>
          <div>
            <p className="rv">Kalathil Kuzhiyil Devadasan Dilin Nair was born on 16 November 1988 in Thiruvananthapuram, Kerala, to Delhi-based Malayali parents. He grew up in Delhi, where dance and hip-hop pulled him in long before the internet made scenes global.</p>
            <p className="rv">In 2008 he began making tracks with childhood friends Ikka and Lil Golu and sharing them online. He also worked as a dancer under the name Max.</p>
            <div className="fact rv"><small className="mono">The Orkut story</small>According to Wikipedia, Yo Yo Honey Singh heard a track on Orkut uploaded by the trio’s early collective, which led to the formation of Mafia Mundeer.</div>
          </div>
        </div>
      </div>
    </section>
  );
}
