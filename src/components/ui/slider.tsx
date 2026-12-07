"use client";
import React, { useState, useEffect } from "react";

type Props = {
  min: number;
  max: number;
  minLimit?: number;
  maxLimit?: number;
  step: number;
  onChange: (values: { min: number; max: number }) => void;
};

const DoubleThumbSlider = ({
  min,
  max,
  minLimit = 0,
  maxLimit = 500,
  step,
  onChange,
}: Props) => {
  const [minVal, setMinVal] = useState(min);
  const [maxVal, setMaxVal] = useState(max);

  useEffect(() => {
    setMinVal(min);
    setMaxVal(max);
  }, [min, max]);

  const leftPct = Math.max(
    0,
    Math.min(100, ((minVal - minLimit) / (maxLimit - minLimit)) * 100)
  );
  const rightPct = Math.max(
    0,
    Math.min(100, ((maxVal - minLimit) / (maxLimit - minLimit)) * 100)
  );

  const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.min(Number(e.target.value), maxVal - step);
    setMinVal(value);
    onChange({ min: value, max: maxVal });
  };

  const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.max(Number(e.target.value), minVal + step);
    setMaxVal(value);
    onChange({ min: minVal, max: value });
  };

  return (
    <div className="pt-2 pb-1">
      {/* Sparkline distribution graphic */}
      <div className="relative h-14 w-full flex items-end">
        <svg
          viewBox="0 0 220 56"
          className="w-full h-full overflow-visible"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="priceDistGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#5B4EF5" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#5B4EF5" stopOpacity="0.04" />
            </linearGradient>
          </defs>
          <path
            d="M 0 54 L 18 48 L 36 42 L 54 44 L 74 20 L 92 34 L 112 8 L 130 28 L 148 16 L 168 38 L 188 46 L 220 54 Z"
            fill="url(#priceDistGrad)"
          />
          <path
            d="M 0 54 L 18 48 L 36 42 L 54 44 L 74 20 L 92 34 L 112 8 L 130 28 L 148 16 L 168 38 L 188 46 L 220 54"
            fill="none"
            stroke="#5B4EF5"
            strokeOpacity="0.25"
            strokeWidth="1.5"
          />
        </svg>

        {/* Dark price readout pills aligned above thumbs */}
        <span
          className="absolute bottom-2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-slate-900 text-white text-[11px] font-semibold tabular-nums shadow-sm pointer-events-none"
          style={{ left: `${Math.max(12, Math.min(82, leftPct))}%` }}
        >
          ${minVal}
        </span>
        <span
          className="absolute bottom-2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-slate-900 text-white text-[11px] font-semibold tabular-nums shadow-sm pointer-events-none"
          style={{ left: `${Math.max(18, Math.min(88, rightPct))}%` }}
        >
          ${maxVal}
        </span>
      </div>

      {/* Track + dual range inputs */}
      <div className="relative h-5 flex items-center">
        <div className="w-full h-1.5 rounded-full bg-slate-200 relative">
          <div
            className="absolute h-1.5 rounded-full bg-[#5B4EF5]"
            style={{
              left: `${leftPct}%`,
              width: `${Math.max(0, rightPct - leftPct)}%`,
            }}
          />
        </div>
        <input
          type="range"
          min={minLimit}
          max={maxLimit}
          step={step}
          value={minVal}
          onChange={handleMinChange}
          aria-label="Minimum price"
          className="absolute inset-0 w-full h-full m-0"
        />
        <input
          type="range"
          min={minLimit}
          max={maxLimit}
          step={step}
          value={maxVal}
          onChange={handleMaxChange}
          aria-label="Maximum price"
          className="absolute inset-0 w-full h-full m-0"
        />
      </div>
    </div>
  );
};

export default DoubleThumbSlider;
