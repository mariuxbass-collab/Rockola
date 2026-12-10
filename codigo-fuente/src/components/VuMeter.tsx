import React, { useEffect, useRef, useState } from 'react';
import { jukeboxEngine } from '../audio/jukeboxEngine';
import { FontSizeScale, ToneSettings } from '../types/rockola';

interface VuMeterProps {
  tone: ToneSettings;
  pulseTimestamp: number;
  fontSizeScale: FontSizeScale;
}

const SCALE_MARKS = [
  { label: '-20', pos: 0.06, red: false },
  { label: '-10', pos: 0.24, red: false },
  { label: '-7', pos: 0.36, red: false },
  { label: '-5', pos: 0.48, red: false },
  { label: '-3', pos: 0.62, red: false },
  { label: '0', pos: 0.76, red: false },
  { label: '+1', pos: 0.84, red: true },
  { label: '+2', pos: 0.91, red: true },
  { label: '+3', pos: 0.97, red: true },
];

export const VuMeter: React.FC<VuMeterProps> = ({
  tone,
  pulseTimestamp,
  fontSizeScale,
}) => {
  const [levels, setLevels] = useState<{ left: number; right: number }>({
    left: 0,
    right: 0,
  });

  const toneRef = useRef(tone);
  toneRef.current = tone;

  const pulseRef = useRef(pulseTimestamp);
  pulseRef.current = pulseTimestamp;

  useEffect(() => {
    let rafId = 0;
    let smoothL = 0;
    let smoothR = 0;

    const tick = (nowMs: number) => {
      const t = toneRef.current;
      const bins = jukeboxEngine.getFrequencyBins(16);
      const audioEnergy =
        bins.reduce((acc, v) => acc + v, 0) / Math.max(1, bins.length);

      // Boost from Bass/Mid/Treble EQ + Volume
      const eqBoost =
        ((t.bassGain + 12) / 24) * 0.25 +
        ((t.midGain + 12) / 24) * 0.2 +
        ((t.trebleGain + 12) / 24) * 0.2;

      // Short transient kick when user selects a band, genre, or platform
      const sincePulse = Date.now() - pulseRef.current;
      const transient =
        sincePulse >= 0 && sincePulse < 750
          ? Math.exp(-sincePulse / 240) * 0.42
          : 0;

      // Subtle analog life scaled by volume + warmth when idle
      const timeSec = nowMs / 1000;
      const harmonicIdle =
        t.volume > 0.02
          ? (0.14 +
              0.08 * Math.sin(timeSec * 3.1) +
              0.05 * Math.cos(timeSec * 5.7) +
              t.vinylCrackle * 0.12) *
            t.volume
          : 0;

      const rawTarget = Math.min(
        1,
        Math.max(0, audioEnergy * 1.4 + harmonicIdle + eqBoost * t.volume * 0.55 + transient)
      );

      const stereoOffsetL = 0.03 * Math.sin(timeSec * 4.2);
      const stereoOffsetR = 0.03 * Math.cos(timeSec * 3.9);

      const targetL = Math.min(1, Math.max(0, rawTarget + stereoOffsetL));
      const targetR = Math.min(1, Math.max(0, rawTarget + stereoOffsetR));

      // Realistic VU ballistics (fast attack, smooth release)
      smoothL += (targetL - smoothL) * (targetL > smoothL ? 0.28 : 0.12);
      smoothR += (targetR - smoothR) * (targetR > smoothR ? 0.28 : 0.12);

      setLevels({ left: smoothL, right: smoothR });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const avgLevel = (levels.left + levels.right) / 2;
  // Map 0..1 to -45deg .. +45deg
  const needleAngleL = -45 + levels.left * 90;
  const needleAngleR = -45 + levels.right * 90;
  // Map 0..1 to -20 dB .. +3 dB
  const dbReadout = (-20 + avgLevel * 23).toFixed(1);

  const headingSize =
    fontSizeScale === 'muy_grande'
      ? 'text-base sm:text-lg'
      : fontSizeScale === 'grande'
        ? 'text-base'
        : 'text-sm';

  const segments = 16;

  return (
    <div
      id="vumetro"
      aria-label="Vúmetro analógico estéreo"
      className="bg-[#120E0C] border border-[#F4EFE6]/12 rounded-xl p-4 sm:p-5 space-y-4"
    >
      {/* Top Label + Live dB Readout */}
      <div className="flex items-center justify-between gap-3">
        <span className={`${headingSize} font-semibold text-[#F4EFE6]/85`}>
          Vúmetro Estéreo (L / R)
        </span>
        <span
          className={`font-mono ${headingSize} font-semibold tabular-nums ${
            Number(dbReadout) > 0 ? 'text-[#F87171]' : 'text-[#93C5FD]'
          }`}
        >
          {Number(dbReadout) > 0 ? `+${dbReadout}` : dbReadout} dB
        </span>
      </div>

      {/* Dual Analog VU Meter Dials */}
      <div className="grid grid-cols-2 gap-3">
        {[
          { channel: 'L', angle: needleAngleL },
          { channel: 'R', angle: needleAngleR },
        ].map(({ channel, angle }) => (
          <div
            key={channel}
            className="relative h-24 rounded-lg overflow-hidden border border-[#F4EFE6]/15 bg-gradient-to-b from-[#29221A] via-[#211B14] to-[#17120E] shadow-inner flex flex-col justify-between p-2"
          >
            {/* Warm Backlight Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_95%,rgba(245,180,90,0.22),transparent_70%)]"
            />

            {/* VU Arc Scale SVG */}
            <svg
              viewBox="0 0 180 90"
              className="w-full h-full relative z-10"
              aria-hidden="true"
            >
              {/* Safe Black/Ivory Scale Arc (-20 to 0 dB) */}
              <path
                d="M 22 70 A 78 78 0 0 1 132 30"
                fill="none"
                stroke="#F4EFE6"
                strokeOpacity="0.65"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              {/* Red Overdrive Arc (0 to +3 dB) */}
              <path
                d="M 134 31 A 78 78 0 0 1 158 70"
                fill="none"
                stroke="#EF4444"
                strokeWidth="3.5"
                strokeLinecap="round"
              />

              {/* Scale Ticks & Labels */}
              {SCALE_MARKS.map((m) => {
                const rad = ((-45 + m.pos * 90 - 90) * Math.PI) / 180;
                const cx = 90;
                const cy = 96;
                const rInner = 64;
                const rOuter = 72;
                const rText = 55;
                const x1 = cx + rInner * Math.cos(rad);
                const y1 = cy + rInner * Math.sin(rad);
                const x2 = cx + rOuter * Math.cos(rad);
                const y2 = cy + rOuter * Math.sin(rad);
                const tx = cx + rText * Math.cos(rad);
                const ty = cy + rText * Math.sin(rad);

                return (
                  <g key={m.label}>
                    <line
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke={m.red ? '#EF4444' : '#F4EFE6'}
                      strokeOpacity={m.red ? 1 : 0.75}
                      strokeWidth="1.4"
                    />
                    <text
                      x={tx}
                      y={ty}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fontSize="7.5"
                      fontFamily="JetBrains Mono, monospace"
                      fill={m.red ? '#FCA5A5' : '#F4EFE6'}
                      opacity={0.85}
                    >
                      {m.label}
                    </text>
                  </g>
                );
              })}

              {/* Channel & VU Stamp */}
              <text
                x="90"
                y="62"
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fill="#F4EFE6"
                opacity="0.7"
              >
                VU · {channel}
              </text>

              {/* Sweeping Mechanical Needle */}
              <g transform={`rotate(${angle} 90 96)`}>
                <line
                  x1="90"
                  y1="96"
                  x2="90"
                  y2="20"
                  stroke="#F59E0B"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </g>

              {/* Pivot Cap */}
              <circle cx="90" cy="94" r="6" fill="#120E0C" stroke="#D4A359" strokeWidth="1.5" />
            </svg>
          </div>
        ))}
      </div>

      {/* Stereo Segmented Peak LED Bars */}
      <div className="space-y-1.5">
        {[
          { label: 'L', level: levels.left },
          { label: 'R', level: levels.right },
        ].map((ch) => (
          <div key={ch.label} className="flex items-center gap-2.5">
            <span className="font-mono text-xs font-semibold text-[#F4EFE6]/60 w-3">
              {ch.label}
            </span>
            <div className="flex-1 grid grid-cols-16 gap-1">
              {Array.from({ length: segments }, (_, i) => {
                const threshold = (i + 1) / segments;
                const lit = ch.level >= threshold - 0.03;
                const isRed = i >= 13;
                const isAmber = i >= 10 && i < 13;
                const activeColor = isRed
                  ? 'bg-[#EF4444]'
                  : isAmber
                    ? 'bg-[#F59E0B]'
                    : 'bg-[#3B82F6]';
                return (
                  <div
                    key={i}
                    className={`h-2 rounded-xs transition-opacity duration-75 ${
                      lit ? activeColor : 'bg-[#F4EFE6]/10'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
