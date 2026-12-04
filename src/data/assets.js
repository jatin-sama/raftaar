// All media lives in /public/assets so it is cached and served as real files.
const base = import.meta.env.BASE_URL;
export const asset = (name) => `${base}assets/${name}`;

export const A = {
  heroVideo: asset('hero.mp4'),
  heroPoster: asset('hero-poster.jpg'),
  concertVideo: asset('concert.mp4'),
  concertPoster: asset('concert-poster.jpg'),
  originPortrait: asset('origin-portrait.jpg'),
  photos: {
    neon: asset('photo-neon-crown.jpg'),
    legacy: asset('photo-legacy-set.jpg'),
    walking: asset('photo-walking-in.jpg'),
    closeUp: asset('photo-close-up.jpg'),
  },
  covers: {
    zero: asset('cover-zero-to-infinity.jpg'),
    nair: asset('cover-mr-nair.jpg'),
    hd1: asset('cover-hard-drive-1.jpg'),
    hd2: asset('cover-hard-drive-2.jpg'),
  },
  products: {
    hat: asset('product-hat.jpg'),
    tee: asset('product-tee.jpg'),
    sticker: asset('product-sticker.jpg'),
    poster: asset('product-poster.jpg'),
  },
};
