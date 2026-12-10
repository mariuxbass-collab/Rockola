export type MusicPlatform = 'ytmusic' | 'spotify';

export type SelectionKind = 'banda' | 'genero';

export type FontSizeScale = 'normal' | 'grande' | 'muy_grande';

export interface ToneSettings {
  volume: number;
  bassGain: number;
  midGain: number;
  trebleGain: number;
  vinylCrackle: number;
}

export type GenreCategory =
  | 'Todos'
  | 'Reggae'
  | 'Jazz'
  | 'Acid Jazz'
  | 'Funk'
  | 'R&B'
  | 'Soul'
  | 'Cuarteto'
  | 'Cumbia'
  | 'Personalizado';

export type SynthStyle =
  | 'reggae'
  | 'jazz'
  | 'acidjazz'
  | 'funk'
  | 'rnb'
  | 'soul'
  | 'cuarteto'
  | 'cumbia';

export interface MusicalArrangement {
  style: SynthStyle;
  chords: number[][];
  bassPattern: (number | null)[][];
  melodyPattern: (number | null)[][];
  swing: number;
}

export interface RockolaTrack {
  id: string;
  code: string;
  title: string;
  bSideTitle: string;
  artist: string;
  year: number;
  genre: Exclude<GenreCategory, 'Todos'>;
  recordLabel: string;
  bpm: number;
  durationSec: number;
  coverUrl: string;
  accentHex: string;
  arrangement?: MusicalArrangement;
  audioObjectUrl?: string;
}
