import React, { useCallback, useEffect, useRef, useState } from 'react';
import { jukeboxEngine } from './audio/jukeboxEngine';
import { AmpTonePanel } from './components/AmpTonePanel';
import { BandGenreSelector } from './components/BandGenreSelector';
import { Header } from './components/Header';
import { DEFAULT_BANDS, DEFAULT_GENRES } from './data/catalog';
import {
  FontSizeScale,
  MusicPlatform,
  SelectionKind,
  ToneSettings,
} from './types/rockola';

const STORAGE_BANDS_KEY = 'rockola_bands_v2';
const STORAGE_GENRES_KEY = 'rockola_genres_v2';
const STORAGE_PLATFORM_KEY = 'rockola_platform_v2';
const STORAGE_TONE_KEY = 'rockola_tone_v1';
const STORAGE_FONTSIZE_KEY = 'rockola_fontsize_v1';

const DEFAULT_TONE: ToneSettings = {
  volume: 0.78,
  bassGain: 2,
  midGain: 0,
  trebleGain: 1,
  vinylCrackle: 0.2,
};

function readStringList(key: string, fallback: string[]): string[] {
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.filter((x): x is string => typeof x === 'string');
      }
    }
  } catch {
    // ignore
  }
  return fallback;
}

function readPlatform(): MusicPlatform {
  try {
    const raw = localStorage.getItem(STORAGE_PLATFORM_KEY);
    if (raw === 'spotify' || raw === 'ytmusic') return raw;
  } catch {
    // ignore
  }
  return 'ytmusic';
}

function readFontSize(): FontSizeScale {
  try {
    const raw = localStorage.getItem(STORAGE_FONTSIZE_KEY);
    if (raw === 'normal' || raw === 'grande' || raw === 'muy_grande') return raw;
  } catch {
    // ignore
  }
  return 'grande';
}

function readInitialTone(): ToneSettings {
  try {
    const raw = localStorage.getItem(STORAGE_TONE_KEY);
    if (raw) {
      return { ...DEFAULT_TONE, ...JSON.parse(raw) };
    }
  } catch {
    // ignore
  }
  return DEFAULT_TONE;
}

export default function App() {
  const [bands, setBands] = useState<string[]>(() =>
    readStringList(STORAGE_BANDS_KEY, DEFAULT_BANDS)
  );
  const [genres, setGenres] = useState<string[]>(() =>
    readStringList(STORAGE_GENRES_KEY, DEFAULT_GENRES)
  );
  const [activeKind, setActiveKind] = useState<SelectionKind>('banda');
  const [selectedName, setSelectedName] = useState<string>(
    () => readStringList(STORAGE_BANDS_KEY, DEFAULT_BANDS)[0] ?? ''
  );
  const [platform, setPlatform] = useState<MusicPlatform>(readPlatform);
  const [fontSizeScale, setFontSizeScale] = useState<FontSizeScale>(readFontSize);
  const [tone, setTone] = useState<ToneSettings>(readInitialTone);
  const [pulseTimestamp, setPulseTimestamp] = useState<number>(0);

  const addInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_BANDS_KEY, JSON.stringify(bands));
    } catch {
      // ignore
    }
  }, [bands]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_GENRES_KEY, JSON.stringify(genres));
    } catch {
      // ignore
    }
  }, [genres]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PLATFORM_KEY, platform);
    } catch {
      // ignore
    }
  }, [platform]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_FONTSIZE_KEY, fontSizeScale);
    } catch {
      // ignore
    }
  }, [fontSizeScale]);

  useEffect(() => {
    jukeboxEngine.updateTone(tone);
    try {
      localStorage.setItem(STORAGE_TONE_KEY, JSON.stringify(tone));
    } catch {
      // ignore
    }
  }, [tone]);

  const triggerPulse = useCallback(() => {
    setPulseTimestamp(Date.now());
  }, []);

  const handleChangeKind = useCallback(
    (kind: SelectionKind) => {
      jukeboxEngine.playButtonClick();
      triggerPulse();
      setActiveKind(kind);
      const list = kind === 'banda' ? bands : genres;
      setSelectedName(list[0] ?? '');
    },
    [bands, genres, triggerPulse]
  );

  const handleSelectItem = useCallback(
    (name: string, kind: SelectionKind) => {
      jukeboxEngine.playButtonClick();
      triggerPulse();
      setActiveKind(kind);
      setSelectedName(name);
    },
    [triggerPulse]
  );

  const handleAddItem = useCallback(
    (name: string, kind: SelectionKind) => {
      jukeboxEngine.playButtonClick();
      triggerPulse();
      if (kind === 'banda') {
        setBands((prev) =>
          prev.some((b) => b.toLowerCase() === name.toLowerCase())
            ? prev
            : [...prev, name]
        );
      } else {
        setGenres((prev) =>
          prev.some((g) => g.toLowerCase() === name.toLowerCase())
            ? prev
            : [...prev, name]
        );
      }
      setSelectedName(name);
    },
    [triggerPulse]
  );

  const handleRemoveItem = useCallback(
    (name: string, kind: SelectionKind) => {
      jukeboxEngine.playButtonClick();
      triggerPulse();
      if (kind === 'banda') {
        setBands((prev) => {
          const next = prev.filter((b) => b !== name);
          if (selectedName === name) {
            setSelectedName(next[0] ?? '');
          }
          return next;
        });
      } else {
        setGenres((prev) => {
          const next = prev.filter((g) => g !== name);
          if (selectedName === name) {
            setSelectedName(next[0] ?? '');
          }
          return next;
        });
      }
    },
    [selectedName, triggerPulse]
  );

  const handleResetDefaults = useCallback(
    (kind: SelectionKind) => {
      jukeboxEngine.playButtonClick();
      triggerPulse();
      if (kind === 'banda') {
        setBands(DEFAULT_BANDS);
        setSelectedName(DEFAULT_BANDS[0]);
      } else {
        setGenres(DEFAULT_GENRES);
        setSelectedName(DEFAULT_GENRES[0]);
      }
    },
    [triggerPulse]
  );

  const handleLaunchPlatform = useCallback(
    (nextPlatform: MusicPlatform) => {
      jukeboxEngine.playButtonClick();
      triggerPulse();
      setPlatform(nextPlatform);
    },
    [triggerPulse]
  );

  const handleChangeFontSize = useCallback((scale: FontSizeScale) => {
    jukeboxEngine.playButtonClick();
    setFontSizeScale(scale);
  }, []);

  const handleUpdateTone = useCallback(
    (next: ToneSettings) => {
      setTone(next);
      triggerPulse();
    },
    [triggerPulse]
  );

  const handleFocusAdd = useCallback(() => {
    document.getElementById('selector')?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
      addInputRef.current?.focus();
    }, 250);
  }, []);

  return (
    <div className="min-h-screen bg-[#120E0C] text-[#F4EFE6] flex flex-col">
      <Header onSelectKind={handleChangeKind} onFocusAdd={handleFocusAdd} />

      <main className="flex-1 max-w-[1280px] w-full mx-auto px-6 py-8 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-6 flex flex-col">
            <BandGenreSelector
              bands={bands}
              genres={genres}
              activeKind={activeKind}
              selectedName={selectedName}
              platform={platform}
              fontSizeScale={fontSizeScale}
              inputRef={addInputRef}
              onChangeKind={handleChangeKind}
              onSelectItem={handleSelectItem}
              onAddItem={handleAddItem}
              onRemoveItem={handleRemoveItem}
              onResetDefaults={handleResetDefaults}
              onLaunchPlatform={handleLaunchPlatform}
              onChangeFontSize={handleChangeFontSize}
            />
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <AmpTonePanel
              tone={tone}
              pulseTimestamp={pulseTimestamp}
              fontSizeScale={fontSizeScale}
              onUpdateTone={handleUpdateTone}
            />
          </div>
        </div>
      </main>

      <footer className="border-t border-[#F4EFE6]/10 mt-8">
        <div className="max-w-[1280px] mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#F4EFE6]/55">
          <span>Rockola · Bandas y Géneros · YouTube Music y Spotify</span>
          <a
            href="./rockola-app.zip"
            download="rockola-app.zip"
            className="px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold transition-colors whitespace-nowrap"
          >
            Descargar Proyecto (.zip)
          </a>
        </div>
      </footer>
    </div>
  );
}
