import Hero from '../sections/Hero.jsx';
import Music from '../sections/Music.jsx';
import Live from '../sections/Live.jsx';
import Gallery from '../sections/Gallery.jsx';
import Store from '../sections/Store.jsx';
import Work from '../sections/Work.jsx';
import StoryBand from '../sections/StoryBand.jsx';
import Label from '../sections/Label.jsx';
import Book from '../sections/Book.jsx';
import Pit from '../sections/Pit.jsx';
import { FilmStrip, Ticker, Wave } from '../components/Decor.jsx';

export default function Home({ reduced }) {
  return (
    <div id="v-home">
      <Hero reduced={reduced} />
      <Ticker />
      <main id="main" tabIndex={-1}>
        <Wave n={0} />
        <Music />
        <Live reduced={reduced} />
        <Gallery />
        <Store />
        <Work />
        <StoryBand />
        <Label />
        <FilmStrip />
        <Book />
        <Pit />
      </main>
    </div>
  );
}
