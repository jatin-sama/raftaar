import { A } from './assets.js';

export const CONTACT = {
  booking: 'management@raftaar.example', // placeholder: replace with the team inbox
  demos: 'demos@kalamkaar.example', // placeholder
};

export const LINKS = {
  spotify: 'https://open.spotify.com/search/Raftaar',
  appleMusic: 'https://music.apple.com/artist/574786227',
};

export const NAV = [
  { href: '#story', id: 'story', label: 'The Story', className: 'ns' },
  { href: '#archive', id: 'archive', label: 'Music' },
  { href: '#live', id: 'live', label: 'Live' },
  { href: '#frames', id: 'frames', label: 'Gallery' },
  { href: '#store', id: 'store', label: 'Store' },
  { href: '#dim', id: 'dim', label: 'Work' },
];

export const MARQUEE = ['DELHI', 'KERALA', 'HIP-HOP', 'KALAMKAAR', 'DESI HIP-HOP', 'SWAG MERA DESI', 'HARD DRIVE', 'LEGACY'];

export const TIMELINE = [
  { year: '2008', title: 'The first tracks', text: 'He starts rapping with childhood friends Ikka and Lil Golu, posting songs online while also working as a dancer called Max.', source: 'Wikipedia' },
  { year: '2009–11', title: 'Mafia Mundeer', text: 'Yo Yo Honey Singh gathers the trio, alongside Badshah, into the Delhi crew Mafia Mundeer. Early tracks include Gadbad (2009) and Sadko Pe Khaali Peeli Firta Mai (2010).', source: 'Wikipedia' },
  { year: '2011', title: 'On the dance floor', text: 'He appears on Dance India Dance in the Doubles round with friend Manik, a short run that put his name on national TV.', source: 'Republic World' },
  { year: '2012', title: 'The split and the solo turn', text: 'Mafia Mundeer breaks up. Raftaar goes solo with “Bottle” featuring Deep Money, and forms The Titans with Badshah and Sachh.', source: 'Scroll.in · Wikiwand' },
  { year: '2013', title: 'Swag Mera Desi', text: '“Swag Mera Desi” with Manj Musik takes off and later wins Best Urban Single at the Brit Asia TV Music Awards. His Bollywood debut arrives with “Tamanche Pe Disco”.', source: 'Wikipedia · Republic World' },
  { year: '2017', title: 'Kalamkaar', text: 'He launches his label Kalamkaar, giving independent Indian hip-hop artists a home.', source: 'Wikipedia · Outlook India' },
  { year: '2018', title: 'Zero to Infinity', text: 'He releases the album Zero to Infinity and becomes a gang leader on Roadies Xtreme.', source: 'Qobuz · Kiddle', image: A.covers.zero, kind: 'cover' },
  { year: '2019', title: 'Judge and leader', text: 'Judges MTV Hustle and Dance India Dance: Battle of the Champions, and leads the winning team on Roadies: Real Heroes.', source: 'Wikipedia' },
  { year: '2020', title: 'Mr. Nair', text: 'His album Mr. Nair, named for his own surname, lets him tell the story of his struggles and success. He also leads a Roadies: Revolution gang.', source: 'IANS', image: A.covers.nair, kind: 'cover' },
  { year: '2022', title: 'Hard Drive Vol. 1', text: 'On his 34th birthday he surprise-releases a seven-track record with Badshah, Faris Shafi, KR$NA, Karma and Deep Kalsi.', source: 'Rolling Stone India', image: A.covers.hd1, kind: 'cover' },
  { year: '2024', title: 'Hard Drive Vol. 2', text: 'He follows up with Hard Drive Vol. 2 and returns as an MTV Hustle judge.', source: 'Album listing · Kiddle', image: A.covers.hd2, kind: 'cover' },
  { year: '2026', title: 'Legacy', text: 'He fronts the reality series Legacy with KR$NA, spotlighting emerging rappers, and is announced with KR$NA for NH7 Weekender 2026.', source: 'IANS · Rolling Stone India', image: A.photos.legacy, kind: 'photo' },
];

export const MUSIC = {
  Albums: [
    { year: '2018', title: 'Zero to Infinity', note: 'Album', cover: A.covers.zero },
    { year: '2020', title: 'Mr. Nair', note: 'Album about his own story', cover: A.covers.nair },
    { year: '2022', title: 'Hard Drive Vol. 1', note: 'Seven tracks with Badshah, Faris Shafi, KR$NA, Karma, Deep Kalsi', cover: A.covers.hd1 },
    { year: '2024', title: 'Hard Drive Vol. 2', note: 'Album', cover: A.covers.hd2 },
  ],
  Collaborations: [
    { year: '2013', title: 'Swag Mera Desi', note: 'With Manj Musik · Best Urban Single, Brit Asia TV Music Awards' },
    { year: '2012', title: 'Bottle', note: 'Featuring Deep Money' },
    { year: '—', title: 'All Black', note: 'Punjabi-scene collaboration' },
    { year: '2010', title: 'Kamli Kamli', note: 'Rimz J ft. Raftaar and Yo Yo Honey Singh' },
  ],
  Bollywood: [
    { year: '2013', title: 'Tamanche Pe Disco', note: 'His Bollywood debut' },
    { year: '—', title: 'Dhaakad', note: 'Bollywood track featuring his rap' },
  ],
  'Early crew': [
    { year: '2009', title: 'Sharaabia', note: 'Preet Harpal, Raftaar, Yo Yo Honey Singh' },
    { year: '2009', title: 'Gadbad', note: 'Raftaar, Ikka, Lil Golu, Yo Yo Honey Singh · Mafia Mundeer Records' },
    { year: '2010', title: 'Sadko Pe Khaali Peeli Firta Mai', note: 'Raftaar and Yo Yo Honey Singh · Mafia Mundeer Records' },
  ],
};

export const SHOWS = [
  { year: '2026', place: 'NH7 Weekender · Raftaar ✕ KR$NA', tag: 'Announced' },
  { year: 'TBA', place: 'Delhi', tag: 'Demo' },
  { year: 'TBA', place: 'Mumbai', tag: 'Demo' },
  { year: 'TBA', place: 'Kochi', tag: 'Demo' },
];

export const GALLERY = [
  { cls: 'g1', src: A.photos.neon, caption: 'Neon crown, newsprint wall', label: 'Enlarge photo: portrait under a neon crown sign against a newsprint wall', alt: 'Portrait lit in orange under a neon crown sign, with newsprint-covered walls behind, wearing gold-rimmed aviator glasses and an embroidered denim jacket' },
  { cls: 'g2', src: A.photos.legacy, caption: 'The Legacy set', label: 'Enlarge photo: two men seated in leather armchairs in front of a neon Legacy sign', alt: 'Two men seated in brown leather armchairs on a stage set, with a neon sign reading Legacy behind them' },
  { cls: 'g3', src: A.photos.walking, caption: 'Walking in', label: 'Enlarge photo: a group walking outdoors in streetwear', alt: 'A group walking towards the camera outdoors in streetwear, with a black vanity van behind them' },
  { cls: 'g4', src: A.photos.closeUp, caption: 'Close-up', label: 'Enlarge photo: close-up portrait in small tinted glasses', alt: 'Close-up of a smiling man with wavy hair and small tinted gold-rimmed glasses' },
];

export const PRODUCTS = [
  { cls: 'sp1', name: 'Kalamkaar Tee', note: 'Back-print tee · concept', image: A.products.tee },
  { cls: 'sp2', name: 'Kalamkaar Limited Edition Hat', note: 'Embroidered cap · concept', image: A.products.hat },
  { cls: 'sp3', name: 'Raftaar Poster', note: 'The Art of Speed · concept print', image: A.products.poster },
  { cls: 'sp4', name: 'Zero to Infinity Vinyl Sticker', note: 'Die-cut sticker · concept', image: A.products.sticker },
];

export const WORK = [
  { color: 'var(--yel)', n: '01', title: 'On Stage', body: 'Festivals, club shows and campus tours. Share the city, date and format in the booking form.', href: '#book', cta: 'Book a show →' },
  { color: 'var(--crim)', n: '02', title: 'On Screen', body: 'Judging, hosting and mentoring, from Roadies gangs and MTV Hustle to Dance India Dance and the 2026 series Legacy with KR$NA.', href: '#book', cta: 'Talk to the team →' },
  { color: 'var(--yel)', n: '03', title: 'On The Track', body: 'Features, collaborations and writing sessions. He has worked with Badshah, KR$NA, Brodha V, Nucleya, Deep Kalsi and more.', href: '#book', cta: 'Propose a feature →' },
  { color: 'var(--crim)', n: '04', title: 'With Brands', body: 'Campaigns, launches and ambassador projects that fit his world: streetwear, music, dance and youth culture.', href: '#book', cta: 'Start a partnership →' },
  { color: 'var(--yel)', n: '05', title: 'At Kalamkaar', body: 'His label, founded in 2017 to back independent Indian hip-hop. Artists can send demos for the team to hear.', href: '#label', cta: 'Send a demo →' },
];

export const HIGHLIGHTS = [
  { title: 'Early mainstream', text: 'Wikipedia describes him as one of the first rappers in India to break into the mainstream music industry.' },
  { title: 'Recognised', text: '“Swag Mera Desi” with Manj Musik won Best Urban Single at the Brit Asia TV Music Awards.' },
  { title: 'A scene’s origin', text: 'Mafia Mundeer, the Delhi crew behind early NCR hip-hop, included Honey Singh, Badshah, Ikka, Lil Golu and Raftaar before it split in 2012.' },
];

export const FACTS = [
  ['Real name', 'Dilin Nair'],
  ['Born', '16 Nov 1988, Thiruvananthapuram, Kerala'],
  ['Based', 'Delhi'],
  ['Label', 'Kalamkaar (est. 2017)'],
  ['Albums', 'Zero to Infinity (2018), Mr. Nair (2020), Hard Drive Vol. 1 (2022), Hard Drive Vol. 2 (2024)'],
  ['On screen', 'MTV Hustle, Roadies, Dance India Dance, Legacy'],
];

export const BIO = 'Raftaar (Dilin Nair) is an Indian rapper, lyricist, dancer and label founder. Born on 16 November 1988 in Thiruvananthapuram, Kerala, and raised in Delhi, he began rapping around 2008 and rose with Mafia Mundeer before going solo in 2012. He broke through with “Swag Mera Desi” (2013) and founded the label Kalamkaar in 2017. His albums include Zero to Infinity (2018), Mr. Nair (2020) and Hard Drive Vol. 1 and 2. He has appeared as a judge and gang leader on shows including MTV Hustle and Roadies.';

export const SOURCES = [
  ['Wikipedia', 'https://en.wikipedia.org/wiki/Raftaar'],
  ['Outlook India', 'https://www.outlookindia.com/entertainment-spotlight/profiles/raftaar'],
  ['Scroll.in', 'https://scroll.in/reel/881612/scroll_in'],
  ['Rolling Stone India', 'https://rollingstoneindia.com/raftaar-hard-drive-vol-1-album-review/amp'],
  ['IANS', 'https://www.newkerala.com/news/a/raftaar-says-hip-hop-voice-people-596.htm'],
  ['Apple Music', 'https://music.apple.com/nz/artist/raftaar/574786227'],
];

export const FILM_FRAMES = [A.heroPoster, A.photos.walking, A.concertPoster, A.photos.neon, A.originPortrait, A.photos.closeUp, A.photos.legacy];
