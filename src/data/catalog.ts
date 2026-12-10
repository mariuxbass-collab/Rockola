import { RockolaTrack } from '../types/rockola';

const COVER_BOLERO = '/src/assets/images/vinyl_cover_bolero_1796936269256.jpg';
const COVER_ROCKABILLY = '/src/assets/images/vinyl_cover_rockabilly_1796936272010.jpg';
const COVER_SOUL = '/src/assets/images/vinyl_cover_soul_1796936270258.jpg';
const COVER_CUMBIA = '/src/assets/images/vinyl_cover_cumbia_1796936272724.jpg';
const COVER_BOSSA = '/src/assets/images/vinyl_cover_bossa_1796936271044.jpg';

export const DEFAULT_BANDS: string[] = [
  'Jamiroquai',
  'Vulfpeck',
  'Sade',
  'Miranda!',
  'Red Hot Chili Peppers',
  'Bruno Mars',
];

export const DEFAULT_GENRES: string[] = [
  'Reggae',
  'Jazz',
  'Acid Jazz',
  'Funk',
  'R&B',
  'Soul',
  'Cuarteto',
  'Cumbia',
];

export const INITIAL_CATALOG: RockolaTrack[] = [
  {
    id: 'track-a1',
    code: 'A1',
    title: 'Cosmic Groove Session',
    bSideTitle: 'Space Cowboy Jam',
    artist: 'Inspirado en Jamiroquai',
    year: 1996,
    genre: 'Acid Jazz',
    recordLabel: 'Soho Wax · 45-101',
    bpm: 118,
    durationSec: 164,
    coverUrl: COVER_SOUL,
    accentHex: '#D4A359',
    arrangement: {
      style: 'acidjazz',
      swing: 0.1,
      chords: [
        [53, 57, 60, 64, 67], // Fmaj9
        [55, 58, 62, 65, 69], // Gm9
        [57, 60, 64, 67, 71], // Am9
        [55, 58, 62, 65, 69], // Gm9
      ],
      bassPattern: [
        [41, null, 41, null, null, 45, 48, null, 41, null, null, 48, 53, null, 48, null],
        [43, null, 43, null, null, 46, 50, null, 43, null, null, 50, 55, null, 50, null],
        [45, null, 45, null, null, 48, 52, null, 45, null, null, 52, 57, null, 52, null],
        [43, null, 43, null, null, 46, 50, null, 53, null, 50, null, 46, null, 43, null],
      ],
      melodyPattern: [
        [69, null, 72, null, 76, null, null, 72, 69, null, 67, null, 65, null, null, null],
        [70, null, 74, null, 77, null, null, 74, 70, null, 69, null, 67, null, null, null],
        [72, null, 76, null, 79, null, null, 76, 72, null, 71, null, 69, null, null, null],
        [74, null, 72, null, 70, null, 69, null, 67, null, 65, null, null, null, null, null],
      ],
    },
  },
  {
    id: 'track-a2',
    code: 'A2',
    title: 'Pocket Clavinet 1612',
    bSideTitle: 'Dean Town Shuffle',
    artist: 'Inspirado en Vulfpeck',
    year: 2015,
    genre: 'Funk',
    recordLabel: 'Vulf Press · 45-204',
    bpm: 112,
    durationSec: 152,
    coverUrl: COVER_ROCKABILLY,
    accentHex: '#C94A38',
    arrangement: {
      style: 'funk',
      swing: 0.08,
      chords: [
        [52, 56, 59, 62], // E7
        [57, 61, 64, 67], // A7
        [52, 56, 59, 62], // E7
        [59, 63, 66, 69], // B7
      ],
      bassPattern: [
        [40, null, 40, 52, null, 47, 49, null, 40, null, 44, 47, null, 49, 47, null],
        [45, null, 45, 57, null, 52, 54, null, 45, null, 49, 52, null, 54, 52, null],
        [40, null, 40, 52, null, 47, 49, null, 40, null, 44, 47, null, 50, 49, null],
        [47, null, 47, 59, null, 54, 56, null, 47, null, 51, 54, null, 56, 54, null],
      ],
      melodyPattern: [
        [64, null, 67, 68, null, 71, null, 68, 64, null, null, 67, 68, null, null, null],
        [69, null, 72, 73, null, 76, null, 73, 69, null, null, 72, 73, null, null, null],
        [71, null, 74, null, 76, null, 74, null, 71, null, 68, null, 64, null, null, null],
        [75, null, 71, null, 69, null, 66, null, 63, null, 64, null, null, null, null, null],
      ],
    },
  },
  {
    id: 'track-a3',
    code: 'A3',
    title: 'Velvet Diamond Rain',
    bSideTitle: 'Midnight Lovers Rock',
    artist: 'Inspirado en Sade',
    year: 1984,
    genre: 'Soul',
    recordLabel: 'Portrait · 45-308',
    bpm: 88,
    durationSec: 176,
    coverUrl: COVER_BOLERO,
    accentHex: '#D4A359',
    arrangement: {
      style: 'soul',
      swing: 0.06,
      chords: [
        [50, 53, 57, 60], // Dm7
        [55, 58, 62, 65], // Gm7
        [57, 60, 64, 67], // Am7
        [50, 53, 57, 60], // Dm7
      ],
      bassPattern: [
        [38, null, null, null, null, null, 45, null, 50, null, null, null, 45, null, null, null],
        [43, null, null, null, null, null, 46, null, 50, null, null, null, 46, null, null, null],
        [45, null, null, null, null, null, 48, null, 52, null, null, null, 48, null, null, null],
        [38, null, null, null, null, null, 45, null, 50, null, null, null, 45, null, null, null],
      ],
      melodyPattern: [
        [69, null, null, 65, 64, null, 62, null, null, null, 65, null, 69, null, null, null],
        [70, null, null, 69, 67, null, 65, null, null, null, 67, null, 70, null, null, null],
        [72, null, null, 71, 69, null, 67, null, 64, null, null, null, null, null, null, null],
        [65, null, null, 64, 62, null, null, null, null, null, null, null, null, null, null, null],
      ],
    },
  },
  {
    id: 'track-a4',
    code: 'A4',
    title: 'Kingston Dub Sunshine',
    bSideTitle: 'One Drop Skank',
    artist: 'Roots Dub Collective',
    year: 1977,
    genre: 'Reggae',
    recordLabel: 'Studio One · 45-402',
    bpm: 78,
    durationSec: 170,
    coverUrl: COVER_CUMBIA,
    accentHex: '#D97B34',
    arrangement: {
      style: 'reggae',
      swing: 0.04,
      chords: [
        [55, 58, 62], // Gm
        [55, 58, 62], // Gm
        [53, 57, 60], // F
        [51, 55, 58], // Eb
      ],
      bassPattern: [
        [43, null, null, 43, null, null, 50, null, 46, null, null, 43, null, null, null, null],
        [43, null, null, 43, null, null, 50, null, 46, null, null, 50, 46, null, null, null],
        [41, null, null, 41, null, null, 48, null, 45, null, null, 41, null, null, null, null],
        [39, null, null, 39, null, null, 46, null, 43, null, null, 39, null, null, null, null],
      ],
      melodyPattern: [
        [67, null, 70, null, 74, null, null, null, 70, null, 67, null, null, null, null, null],
        [74, null, 75, null, 74, null, 70, null, 67, null, null, null, null, null, null, null],
        [65, null, 69, null, 72, null, null, null, 69, null, 65, null, null, null, null, null],
        [67, null, 65, null, 63, null, 62, null, 63, null, null, null, null, null, null, null],
      ],
    },
  },
  {
    id: 'track-b1',
    code: 'B1',
    title: 'Blue Note After Hours',
    bSideTitle: 'Velvet Walk in 4/4',
    artist: 'Quinteto Nocturno',
    year: 1961,
    genre: 'Jazz',
    recordLabel: 'Blue Wax · 45-511',
    bpm: 122,
    durationSec: 168,
    coverUrl: COVER_BOSSA,
    accentHex: '#C5A059',
    arrangement: {
      style: 'jazz',
      swing: 0.24,
      chords: [
        [53, 57, 60, 64], // Fmaj7
        [50, 53, 57, 60], // Dm7
        [55, 58, 62, 65], // Gm7
        [60, 64, 67, 70], // C7
      ],
      bassPattern: [
        [41, null, null, null, 45, null, null, null, 48, null, null, null, 49, null, null, null],
        [50, null, null, null, 45, null, null, null, 43, null, null, null, 41, null, null, null],
        [43, null, null, null, 46, null, null, null, 50, null, null, null, 46, null, null, null],
        [48, null, null, null, 43, null, null, null, 47, null, null, null, 45, null, null, null],
      ],
      melodyPattern: [
        [69, null, 72, null, 76, null, 74, null, 72, null, 69, null, null, null, null, null],
        [69, null, 65, null, 62, null, 65, null, 69, null, null, null, null, null, null, null],
        [67, null, 70, null, 74, null, 72, null, 70, null, 67, null, null, null, null, null],
        [72, null, 70, null, 67, null, 64, null, 65, null, null, null, null, null, null, null],
      ],
    },
  },
  {
    id: 'track-b2',
    code: 'B2',
    title: 'Silk & Gold Slow Jam',
    bSideTitle: 'Silk Road Midnight',
    artist: 'Inspirado en Bruno Mars',
    year: 2018,
    genre: 'R&B',
    recordLabel: 'Silk Press · 45-615',
    bpm: 92,
    durationSec: 162,
    coverUrl: COVER_SOUL,
    accentHex: '#E06D3B',
    arrangement: {
      style: 'rnb',
      swing: 0.12,
      chords: [
        [53, 57, 60, 64], // Fmaj7
        [52, 56, 59, 64], // E7#5
        [57, 60, 64, 67], // Am7
        [55, 58, 62, 65], // Gm7
      ],
      bassPattern: [
        [41, null, null, 41, null, null, 48, null, 41, null, null, 45, null, null, 48, null],
        [40, null, null, 40, null, null, 47, null, 40, null, null, 44, null, null, 47, null],
        [45, null, null, 45, null, null, 52, null, 45, null, null, 48, null, null, 52, null],
        [43, null, null, 43, null, null, 50, null, 43, null, null, 46, null, null, 50, null],
      ],
      melodyPattern: [
        [72, null, 76, null, 79, null, 76, null, 72, null, 69, null, null, null, null, null],
        [71, null, 76, null, 79, null, 76, null, 71, null, 68, null, null, null, null, null],
        [72, null, 76, null, 81, null, 79, null, 76, null, 72, null, null, null, null, null],
        [74, null, 72, null, 70, null, 69, null, 67, null, null, null, null, null, null, null],
      ],
    },
  },
  {
    id: 'track-b3',
    code: 'B3',
    title: 'Tunga Tunga de Córdoba',
    bSideTitle: 'Noche de Baile Popular',
    artist: 'Orquesta Cuartetera',
    year: 1998,
    genre: 'Cuarteto',
    recordLabel: 'Córdoba Disc · 45-709',
    bpm: 136,
    durationSec: 150,
    coverUrl: COVER_ROCKABILLY,
    accentHex: '#C94A38',
    arrangement: {
      style: 'cuarteto',
      swing: 0.02,
      chords: [
        [57, 60, 64], // Am
        [57, 60, 64], // Am
        [52, 56, 59, 62], // E7
        [57, 60, 64], // Am
      ],
      bassPattern: [
        [45, null, null, null, 52, null, null, null, 45, null, null, null, 52, null, 48, null],
        [45, null, null, null, 52, null, null, null, 45, null, null, null, 52, null, 50, null],
        [52, null, null, null, 47, null, null, null, 52, null, null, null, 47, null, 50, null],
        [45, null, null, null, 52, null, null, null, 45, null, null, null, 48, null, 52, null],
      ],
      melodyPattern: [
        [69, null, 72, null, 76, null, 72, null, 69, null, 72, null, 76, null, null, null],
        [76, null, 77, null, 76, null, 72, null, 69, null, null, null, null, null, null, null],
        [68, null, 71, null, 74, null, 71, null, 68, null, 69, null, 71, null, null, null],
        [72, null, 71, null, 69, null, 64, null, 69, null, null, null, null, null, null, null],
      ],
    },
  },
  {
    id: 'track-b4',
    code: 'B4',
    title: 'Cumbia del Farol',
    bSideTitle: 'Brisa de Cartagena',
    artist: 'Sonora del Caribe',
    year: 1971,
    genre: 'Cumbia',
    recordLabel: 'Discos Fuentes · 45-812',
    bpm: 102,
    durationSec: 168,
    coverUrl: COVER_CUMBIA,
    accentHex: '#D97B34',
    arrangement: {
      style: 'cumbia',
      swing: 0.04,
      chords: [
        [55, 58, 62, 67], // Gm
        [55, 58, 62, 67], // Gm
        [50, 54, 57, 60], // D7
        [55, 58, 62, 67], // Gm
      ],
      bassPattern: [
        [43, null, null, null, 46, null, null, null, 50, null, null, null, 46, null, null, null],
        [43, null, null, null, 46, null, null, null, 50, null, null, null, 53, null, null, null],
        [50, null, null, null, 45, null, null, null, 50, null, null, null, 48, null, null, null],
        [43, null, null, null, 46, null, null, null, 50, null, null, null, 43, null, null, null],
      ],
      melodyPattern: [
        [67, null, 70, null, 74, null, 70, null, 67, null, null, 69, 70, null, null, null],
        [74, null, 75, null, 74, null, 70, null, 67, null, null, null, null, null, null, null],
        [66, null, 69, null, 72, null, 69, null, 66, null, null, 67, 69, null, null, null],
        [70, null, 69, null, 67, null, 62, null, 67, null, null, null, null, null, null, null],
      ],
    },
  },
  {
    id: 'track-c1',
    code: 'C1',
    title: 'California Funk Bassline',
    bSideTitle: 'Venice Sunset Slap',
    artist: 'Inspirado en Red Hot Chili Peppers',
    year: 1991,
    genre: 'Funk',
    recordLabel: 'Sunset Wax · 45-901',
    bpm: 116,
    durationSec: 156,
    coverUrl: COVER_ROCKABILLY,
    accentHex: '#C94A38',
    arrangement: {
      style: 'funk',
      swing: 0.06,
      chords: [
        [55, 58, 62, 65], // Gm7
        [60, 63, 67, 70], // Cm7
        [55, 58, 62, 65], // Gm7
        [50, 54, 57, 60], // D7
      ],
      bassPattern: [
        [43, null, 55, null, 43, 46, null, 50, 43, null, 55, null, 53, 50, 46, null],
        [48, null, 60, null, 48, 51, null, 55, 48, null, 60, null, 58, 55, 51, null],
        [43, null, 55, null, 43, 46, null, 50, 43, null, 55, null, 53, 50, 46, null],
        [38, null, 50, null, 42, 45, null, 48, 50, null, 48, null, 45, 42, 38, null],
      ],
      melodyPattern: [
        [67, null, 70, null, 74, null, 70, null, 67, null, null, 65, 67, null, null, null],
        [72, null, 75, null, 79, null, 75, null, 72, null, null, 70, 72, null, null, null],
        [74, null, 72, null, 70, null, 67, null, 65, null, 67, null, null, null, null, null],
        [66, null, 69, null, 72, null, 69, null, 67, null, null, null, null, null, null, null],
      ],
    },
  },
  {
    id: 'track-c2',
    code: 'C2',
    title: 'Electro Pop de Medianoche',
    bSideTitle: 'Brillo en Buenos Aires',
    artist: 'Inspirado en Miranda!',
    year: 2007,
    genre: 'Acid Jazz',
    recordLabel: 'Pelo Disc · 45-922',
    bpm: 124,
    durationSec: 148,
    coverUrl: COVER_BOSSA,
    accentHex: '#C5A059',
    arrangement: {
      style: 'acidjazz',
      swing: 0.04,
      chords: [
        [57, 60, 64, 67], // Am7
        [53, 57, 60, 64], // Fmaj7
        [60, 64, 67, 71], // Cmaj7
        [55, 59, 62, 67], // G6
      ],
      bassPattern: [
        [45, null, 45, null, 57, null, 45, null, 45, null, 45, null, 57, null, 52, null],
        [41, null, 41, null, 53, null, 41, null, 41, null, 41, null, 53, null, 48, null],
        [48, null, 48, null, 60, null, 48, null, 48, null, 48, null, 60, null, 55, null],
        [43, null, 43, null, 55, null, 43, null, 43, null, 47, null, 50, null, 55, null],
      ],
      melodyPattern: [
        [69, null, 72, null, 76, null, 72, null, 71, null, 69, null, 64, null, null, null],
        [65, null, 69, null, 72, null, 69, null, 67, null, 65, null, null, null, null, null],
        [72, null, 76, null, 79, null, 76, null, 74, null, 72, null, null, null, null, null],
        [71, null, 74, null, 79, null, 74, null, 71, null, 67, null, null, null, null, null],
      ],
    },
  },
];
