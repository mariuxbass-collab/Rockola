import React, { useState } from 'react';
import { ExternalLink, Plus, RotateCcw, Trash2 } from 'lucide-react';
import {
  FontSizeScale,
  MusicPlatform,
  SelectionKind,
} from '../types/rockola';

interface BandGenreSelectorProps {
  bands: string[];
  genres: string[];
  activeKind: SelectionKind;
  selectedName: string;
  platform: MusicPlatform;
  fontSizeScale: FontSizeScale;
  inputRef?: React.RefObject<HTMLInputElement | null>;
  onChangeKind: (kind: SelectionKind) => void;
  onSelectItem: (name: string, kind: SelectionKind) => void;
  onAddItem: (name: string, kind: SelectionKind) => void;
  onRemoveItem: (name: string, kind: SelectionKind) => void;
  onResetDefaults: (kind: SelectionKind) => void;
  onLaunchPlatform: (platform: MusicPlatform) => void;
  onChangeFontSize: (scale: FontSizeScale) => void;
}

export function buildPlatformUrl(query: string, platform: MusicPlatform): string {
  const encoded = encodeURIComponent(query.trim());
  if (platform === 'spotify') {
    return `https://open.spotify.com/search/${encoded}`;
  }
  return `https://music.youtube.com/search?q=${encoded}`;
}

export const BandGenreSelector: React.FC<BandGenreSelectorProps> = ({
  bands,
  genres,
  activeKind,
  selectedName,
  platform,
  fontSizeScale,
  inputRef,
  onChangeKind,
  onSelectItem,
  onAddItem,
  onRemoveItem,
  onResetDefaults,
  onLaunchPlatform,
  onChangeFontSize,
}) => {
  const [newItemText, setNewItemText] = useState('');

  const activeItems = activeKind === 'banda' ? bands : genres;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newItemText.trim();
    if (!cleaned) return;
    onAddItem(cleaned, activeKind);
    setNewItemText('');
  };

  // 3 Font Size Scales
  const titleClass =
    fontSizeScale === 'muy_grande'
      ? 'text-3xl sm:text-4xl'
      : fontSizeScale === 'grande'
        ? 'text-2xl sm:text-3xl'
        : 'text-2xl';

  const subtitleClass =
    fontSizeScale === 'muy_grande'
      ? 'text-base sm:text-lg'
      : fontSizeScale === 'grande'
        ? 'text-base'
        : 'text-sm';

  const tabTextClass =
    fontSizeScale === 'muy_grande'
      ? 'text-lg sm:text-xl'
      : fontSizeScale === 'grande'
        ? 'text-base sm:text-lg'
        : 'text-sm sm:text-base';

  const itemTextClass =
    fontSizeScale === 'muy_grande'
      ? 'text-xl sm:text-2xl'
      : fontSizeScale === 'grande'
        ? 'text-lg sm:text-xl'
        : 'text-base';

  const ctaTextClass =
    fontSizeScale === 'muy_grande'
      ? 'text-lg sm:text-xl'
      : fontSizeScale === 'grande'
        ? 'text-base sm:text-lg'
        : 'text-base';

  const ytUrl = selectedName ? buildPlatformUrl(selectedName, 'ytmusic') : '#';
  const spUrl = selectedName ? buildPlatformUrl(selectedName, 'spotify') : '#';

  return (
    <section
      id="selector"
      aria-label="Selector de Bandas y Géneros"
      className="h-full bg-[#1B1512] border border-[#F4EFE6]/10 rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-7"
    >
      {/* Header + 3 Font Size Selector */}
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[#F4EFE6]/10 pb-5">
          <div>
            <h1
              className={`font-display ${titleClass} font-semibold text-[#F4EFE6]`}
            >
              Bandas y Géneros
            </h1>
            <p className={`${subtitleClass} text-[#F4EFE6]/65 mt-1`}>
              Elige una opción y presiona la plataforma para abrirla al instante
            </p>
          </div>

          {/* 3 Font Size Scale Buttons */}
          <div className="flex flex-col sm:items-end gap-1.5 shrink-0">
            <span className="text-xs text-[#F4EFE6]/55">Tamaño de letra</span>
            <div
              role="group"
              aria-label="Seleccionar tamaño de letra"
              className="inline-flex items-center gap-1 p-1 bg-[#120E0C] border border-[#F4EFE6]/12 rounded-xl"
            >
              {(
                [
                  { id: 'normal', label: 'Normal' },
                  { id: 'grande', label: 'Grande' },
                  { id: 'muy_grande', label: 'Muy Grande' },
                ] as const
              ).map((opt) => {
                const active = fontSizeScale === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onChangeFontSize(opt.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#2563EB] text-white'
                        : 'text-[#F4EFE6]/70 hover:text-[#F4EFE6]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 2-Tab Switch: Bandas / Géneros */}
        <div
          role="tablist"
          aria-label="Categoría de selección"
          className="grid grid-cols-2 gap-2 p-1.5 bg-[#120E0C] border border-[#F4EFE6]/10 rounded-xl"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeKind === 'banda'}
            onClick={() => onChangeKind('banda')}
            className={`py-3 px-4 rounded-lg ${tabTextClass} font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeKind === 'banda'
                ? 'bg-[#2563EB] text-white'
                : 'text-[#F4EFE6]/75 hover:text-[#F4EFE6]'
            }`}
          >
            Bandas ({bands.length})
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeKind === 'genero'}
            onClick={() => onChangeKind('genero')}
            className={`py-3 px-4 rounded-lg ${tabTextClass} font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeKind === 'genero'
                ? 'bg-[#2563EB] text-white'
                : 'text-[#F4EFE6]/75 hover:text-[#F4EFE6]'
            }`}
          >
            Géneros ({genres.length})
          </button>
        </div>

        {/* Add New Band / Genre Inline Form */}
        <form onSubmit={handleSubmit} className="flex items-center gap-2.5">
          <input
            ref={inputRef}
            type="text"
            value={newItemText}
            onChange={(e) => setNewItemText(e.target.value)}
            placeholder={
              activeKind === 'banda'
                ? 'Agregar banda (ej. Charly García)...'
                : 'Agregar género (ej. Ska, Bolero)...'
            }
            aria-label={
              activeKind === 'banda'
                ? 'Nombre de nueva banda'
                : 'Nombre de nuevo género'
            }
            className="flex-1 min-w-0 h-12 px-4 rounded-xl bg-[#120E0C] border border-[#F4EFE6]/15 text-base text-[#F4EFE6] placeholder:text-[#F4EFE6]/45 focus:outline-none focus:border-[#3B82F6]"
          />
          <button
            type="submit"
            disabled={!newItemText.trim()}
            className="h-12 px-5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-base font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Plus className="w-4 h-4" />
            <span>Agregar</span>
          </button>
        </form>
      </div>

      {/* Selectable & Editable List of Bands or Genres */}
      <div className="space-y-3 flex-1">
        <div className="flex items-center justify-between text-sm text-[#F4EFE6]/65">
          <span>
            Paso 1 · Selecciona {activeKind === 'banda' ? 'una banda' : 'un género'}
          </span>
          <button
            type="button"
            onClick={() => onResetDefaults(activeKind)}
            className="inline-flex items-center gap-1.5 text-sm text-[#F4EFE6]/65 hover:text-[#60A5FA] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Restaurar</span>
          </button>
        </div>

        {activeItems.length === 0 ? (
          <div className="bg-[#120E0C] border border-[#F4EFE6]/10 rounded-xl p-8 text-center text-base text-[#F4EFE6]/60">
            No hay elementos en esta lista. Agrega uno arriba o pulsa Restaurar.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[320px] overflow-y-auto pr-1">
            {activeItems.map((item, idx) => {
              const isSelected = selectedName === item;
              return (
                <div
                  key={item}
                  className={`flex items-center justify-between rounded-xl border transition-colors ${
                    isSelected
                      ? 'bg-[#2563EB]/20 border-[#3B82F6] text-[#F4EFE6]'
                      : 'bg-[#120E0C] border-[#F4EFE6]/12 text-[#F4EFE6]/90 hover:border-[#F4EFE6]/35'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectItem(item, activeKind)}
                    className="flex-1 min-w-0 px-3.5 py-3 text-left flex items-center gap-3 cursor-pointer"
                  >
                    <span className="font-mono text-sm tabular-nums text-[#60A5FA] shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className={`${itemTextClass} font-semibold truncate`}>
                      {item}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onRemoveItem(item, activeKind)}
                    aria-label={`Quitar ${item}`}
                    className="w-11 h-11 shrink-0 flex items-center justify-center text-[#F4EFE6]/45 hover:text-[#F87171] transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Step 2: Direct-Launch Platform Buttons Only */}
      <div className="space-y-3.5 pt-5 border-t border-[#F4EFE6]/10">
        <div className="flex items-center justify-between gap-3 text-sm text-[#F4EFE6]/65">
          <span>Paso 2 · Selecciona para abrir directamente</span>
          {selectedName && (
            <span className="text-[#93C5FD] text-base font-semibold truncate max-w-[220px]">
              {selectedName}
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <a
            href={ytUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-disabled={!selectedName}
            onClick={() => onLaunchPlatform('ytmusic')}
            className={`h-14 px-5 rounded-xl border ${ctaTextClass} font-semibold inline-flex items-center justify-center gap-2.5 transition-all whitespace-nowrap ${
              !selectedName
                ? 'bg-[#1F242D] border-[#F4EFE6]/10 text-[#F4EFE6]/35 pointer-events-none'
                : platform === 'ytmusic'
                  ? 'bg-[#DC2626] hover:bg-[#B91C1C] border-[#F87171] text-white'
                  : 'bg-[#DC2626]/85 hover:bg-[#DC2626] border-[#EF4444]/60 text-white'
            }`}
          >
            <span>YouTube Music</span>
            <ExternalLink className="w-4 h-4 shrink-0" />
          </a>

          <a
            href={spUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-disabled={!selectedName}
            onClick={() => onLaunchPlatform('spotify')}
            className={`h-14 px-5 rounded-xl border ${ctaTextClass} font-semibold inline-flex items-center justify-center gap-2.5 transition-all whitespace-nowrap ${
              !selectedName
                ? 'bg-[#1F242D] border-[#F4EFE6]/10 text-[#F4EFE6]/35 pointer-events-none'
                : platform === 'spotify'
                  ? 'bg-[#16A34A] hover:bg-[#15803D] border-[#4ADE80] text-white'
                  : 'bg-[#16A34A]/85 hover:bg-[#16A34A] border-[#22C55E]/60 text-white'
            }`}
          >
            <span>Spotify</span>
            <ExternalLink className="w-4 h-4 shrink-0" />
          </a>
        </div>
      </div>
    </section>
  );
};
