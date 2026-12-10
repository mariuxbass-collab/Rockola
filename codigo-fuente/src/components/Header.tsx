import React from 'react';
import { SelectionKind } from '../types/rockola';

interface HeaderProps {
  onSelectKind: (kind: SelectionKind) => void;
  onFocusAdd: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onSelectKind,
  onFocusAdd,
}) => {
  return (
    <header className="border-b border-[#F4EFE6]/10 bg-[#120E0C]/95 backdrop-blur-sm sticky top-0 z-30">
      <div className="max-w-[1280px] mx-auto px-6 py-4 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#selector"
          className="font-display text-3xl font-semibold tracking-tight text-[#F4EFE6] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6]"
        >
          Rockola
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7 text-base font-medium text-[#F4EFE6]/75"
        >
          <a
            href="#selector"
            onClick={() => onSelectKind('banda')}
            className="hover:text-[#F4EFE6] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Bandas
          </a>
          <a
            href="#selector"
            onClick={() => onSelectKind('genero')}
            className="hover:text-[#F4EFE6] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Géneros
          </a>
          <a
            href="#vumetro"
            className="hover:text-[#F4EFE6] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Vúmetro
          </a>
          <a
            href="#amplificador"
            className="hover:text-[#F4EFE6] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Amplificador
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onFocusAdd}
            className="px-5 py-2.5 text-base font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] active:translate-y-px rounded-xl transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4EFE6]"
          >
            Agregar Opción
          </button>
        </div>
      </div>
    </header>
  );
};
