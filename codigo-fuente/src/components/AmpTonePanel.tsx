import React from 'react';
import { RotateCcw, Sliders } from 'lucide-react';
import { FontSizeScale, ToneSettings } from '../types/rockola';
import { RotaryKnob } from './RotaryKnob';
import { VuMeter } from './VuMeter';

interface AmpTonePanelProps {
  tone: ToneSettings;
  pulseTimestamp: number;
  fontSizeScale: FontSizeScale;
  onUpdateTone: (next: ToneSettings) => void;
}

export const AmpTonePanel: React.FC<AmpTonePanelProps> = ({
  tone,
  pulseTimestamp,
  fontSizeScale,
  onUpdateTone,
}) => {
  const titleClass =
    fontSizeScale === 'muy_grande'
      ? 'text-3xl sm:text-4xl'
      : fontSizeScale === 'grande'
        ? 'text-2xl sm:text-3xl'
        : 'text-2xl';

  const subClass =
    fontSizeScale === 'muy_grande'
      ? 'text-base sm:text-lg'
      : fontSizeScale === 'grande'
        ? 'text-base'
        : 'text-sm';

  return (
    <section
      id="amplificador"
      aria-label="Controles de Amplificador, Vúmetro y Tono"
      className="h-full bg-[#1B1512] border border-[#F4EFE6]/10 rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F4EFE6]/10 pb-5">
        <div className="flex items-start gap-3">
          <Sliders className="w-6 h-6 text-[#60A5FA] mt-1 shrink-0" />
          <div>
            <h2 className={`font-display ${titleClass} font-semibold text-[#F4EFE6]`}>
              Amplificador y Tono
            </h2>
            <p className={`${subClass} text-[#F4EFE6]/65 mt-1`}>
              Gira las perillas arrastrando hacia arriba o abajo
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() =>
            onUpdateTone({
              volume: 0.78,
              bassGain: 2,
              midGain: 0,
              trebleGain: 1,
              vinylCrackle: 0.2,
            })
          }
          className="h-11 px-4 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm sm:text-base font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Restablecer</span>
        </button>
      </div>

      {/* Analog Stereo VU Meter */}
      <VuMeter
        tone={tone}
        pulseTimestamp={pulseTimestamp}
        fontSizeScale={fontSizeScale}
      />

      {/* Rotary Knobs Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-7 pt-2 place-items-center flex-1">
        <RotaryKnob
          label="Volumen"
          sublabel="Salida general"
          value={tone.volume}
          min={0}
          max={1}
          step={0.02}
          displayValue={`${Math.round(tone.volume * 100)}%`}
          fontSizeScale={fontSizeScale}
          onChange={(volume) => onUpdateTone({ ...tone, volume })}
        />

        <RotaryKnob
          label="Graves"
          sublabel="180 Hz"
          value={tone.bassGain}
          min={-12}
          max={12}
          step={1}
          bipolar
          displayValue={`${tone.bassGain > 0 ? `+${tone.bassGain}` : tone.bassGain} dB`}
          fontSizeScale={fontSizeScale}
          onChange={(bassGain) => onUpdateTone({ ...tone, bassGain })}
        />

        <RotaryKnob
          label="Medios"
          sublabel="1.1 kHz"
          value={tone.midGain}
          min={-12}
          max={12}
          step={1}
          bipolar
          displayValue={`${tone.midGain > 0 ? `+${tone.midGain}` : tone.midGain} dB`}
          fontSizeScale={fontSizeScale}
          onChange={(midGain) => onUpdateTone({ ...tone, midGain })}
        />

        <RotaryKnob
          label="Agudos"
          sublabel="3.8 kHz"
          value={tone.trebleGain}
          min={-12}
          max={12}
          step={1}
          bipolar
          displayValue={`${tone.trebleGain > 0 ? `+${tone.trebleGain}` : tone.trebleGain} dB`}
          fontSizeScale={fontSizeScale}
          onChange={(trebleGain) => onUpdateTone({ ...tone, trebleGain })}
        />

        <RotaryKnob
          label="Calidez"
          sublabel="Textura analógica"
          value={tone.vinylCrackle}
          min={0}
          max={1}
          step={0.05}
          displayValue={`${Math.round(tone.vinylCrackle * 100)}%`}
          fontSizeScale={fontSizeScale}
          onChange={(vinylCrackle) => onUpdateTone({ ...tone, vinylCrackle })}
        />
      </div>
    </section>
  );
};
