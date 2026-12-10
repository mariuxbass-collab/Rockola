import React, { useCallback, useEffect, useRef, useState } from 'react';
import { FontSizeScale } from '../types/rockola';

interface RotaryKnobProps {
  label: string;
  sublabel?: string;
  value: number;
  min: number;
  max: number;
  step: number;
  displayValue: string;
  onChange: (nextValue: number) => void;
  bipolar?: boolean;
  fontSizeScale?: FontSizeScale;
}

export const RotaryKnob: React.FC<RotaryKnobProps> = ({
  label,
  sublabel,
  value,
  min,
  max,
  step,
  displayValue,
  onChange,
  bipolar = false,
  fontSizeScale = 'normal',
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const dragStartYRef = useRef<number>(0);
  const dragStartValueRef = useRef<number>(value);

  const clampAndStep = useCallback(
    (raw: number) => {
      const clamped = Math.max(min, Math.min(max, raw));
      const stepped = Math.round((clamped - min) / step) * step + min;
      return Number(stepped.toFixed(4));
    },
    [min, max, step]
  );

  useEffect(() => {
    if (!isDragging) return;

    const handlePointerMove = (e: PointerEvent) => {
      const deltaY = dragStartYRef.current - e.clientY;
      const range = max - min;
      const sensitivity = 150;
      const next = clampAndStep(
        dragStartValueRef.current + (deltaY / sensitivity) * range
      );
      onChange(next);
    };

    const handlePointerUp = () => {
      setIsDragging(false);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, [isDragging, min, max, clampAndStep, onChange]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    dragStartYRef.current = e.clientY;
    dragStartValueRef.current = value;
    setIsDragging(true);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowUp' || e.key === 'ArrowRight') {
      e.preventDefault();
      onChange(clampAndStep(value + step));
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') {
      e.preventDefault();
      onChange(clampAndStep(value - step));
    } else if (e.key === 'Home') {
      e.preventDefault();
      onChange(min);
    } else if (e.key === 'End') {
      e.preventDefault();
      onChange(max);
    }
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const direction = e.deltaY < 0 ? 1 : -1;
    onChange(clampAndStep(value + direction * step));
  };

  const ratio = (value - min) / (max - min || 1);
  const angle = -135 + ratio * 270;

  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const arcLength = circumference * 0.75;
  const activeLength = arcLength * ratio;

  const ticks = Array.from({ length: 11 }, (_, i) => -135 + (i / 10) * 270);

  const labelSize =
    fontSizeScale === 'muy_grande'
      ? 'text-xl'
      : fontSizeScale === 'grande'
        ? 'text-lg'
        : 'text-base';

  const valueSize =
    fontSizeScale === 'muy_grande'
      ? 'text-lg'
      : fontSizeScale === 'grande'
        ? 'text-base'
        : 'text-sm';

  return (
    <div className="flex flex-col items-center text-center gap-2.5 select-none">
      <div
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
        aria-valuetext={displayValue}
        onPointerDown={handlePointerDown}
        onKeyDown={handleKeyDown}
        onWheel={handleWheel}
        onDoubleClick={() => onChange(bipolar ? (min + max) / 2 : value)}
        className={`relative w-28 h-28 flex items-center justify-center rounded-full cursor-ns-resize focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6] ${
          isDragging ? 'scale-[1.03]' : 'hover:scale-[1.02]'
        } transition-transform duration-150`}
        title="Arrastra arriba/abajo o usa la rueda para ajustar"
      >
        <svg
          viewBox="0 0 100 100"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          {ticks.map((deg, idx) => (
            <line
              key={idx}
              x1="50"
              y1="4"
              x2="50"
              y2={idx === 0 || idx === 5 || idx === 10 ? '9' : '7.5'}
              stroke={
                idx / 10 <= ratio + 0.01
                  ? 'rgba(96, 165, 250, 0.95)'
                  : 'rgba(244, 239, 230, 0.25)'
              }
              strokeWidth={idx === 5 && bipolar ? '1.8' : '1.2'}
              strokeLinecap="round"
              transform={`rotate(${deg} 50 50)`}
            />
          ))}

          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="rgba(244, 239, 230, 0.12)"
            strokeWidth="3.5"
            strokeDasharray={`${arcLength} ${circumference}`}
            strokeLinecap="round"
            transform="rotate(135 50 50)"
          />

          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="#3B82F6"
            strokeWidth="3.5"
            strokeDasharray={`${activeLength} ${circumference}`}
            strokeLinecap="round"
            transform="rotate(135 50 50)"
          />
        </svg>

        <div
          className="relative w-[70px] h-[70px] rounded-full bg-gradient-to-br from-[#2B303B] via-[#181A20] to-[#0E1014] border border-[#60A5FA]/50 shadow-[0_8px_20px_rgba(0,0,0,0.7),inset_0_1px_2px_rgba(255,255,255,0.12)] flex items-center justify-center"
          style={{
            transform: `rotate(${angle}deg)`,
          }}
        >
          <div className="w-[54px] h-[54px] rounded-full bg-gradient-to-b from-[#232730] to-[#14161B] border border-[#F4EFE6]/10 flex items-start justify-center pt-1.5">
            <div className="w-1.5 h-4 rounded-full bg-[#60A5FA] shadow-[0_0_6px_rgba(96,165,250,0.75)]" />
          </div>
        </div>
      </div>

      <div className="space-y-0.5">
        <div className={`${labelSize} font-semibold text-[#F4EFE6]`}>{label}</div>
        {sublabel && (
          <div className="text-xs text-[#F4EFE6]/55">{sublabel}</div>
        )}
        <div className={`font-mono ${valueSize} font-semibold tabular-nums text-[#93C5FD]`}>
          {displayValue}
        </div>
      </div>
    </div>
  );
};
