import { formatSek } from '../utils/formatters';

interface PriceRangeSliderProps {
  minLimit: number;
  maxLimit: number;
  minValue: number;
  maxValue: number;
  step?: number;
  onChange: (min: number, max: number) => void;
}

export function PriceRangeSlider({
  minLimit,
  maxLimit,
  minValue,
  maxValue,
  step = 500,
  onChange,
}: PriceRangeSliderProps) {
  const handleMinChange = (val: number) => {
    const nextMin = Math.min(val, maxValue - step);
    onChange(nextMin, maxValue);
  };

  const handleMaxChange = (val: number) => {
    const nextMax = Math.max(val, minValue + step);
    onChange(minValue, nextMax);
  };

  const minPercent = ((minValue - minLimit) / (maxLimit - minLimit)) * 100;
  const maxPercent = ((maxValue - minLimit) / (maxLimit - minLimit)) * 100;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs font-medium text-[#242724] tabular-nums">
        <span>{formatSek(minValue)}</span>
        <span className="text-[#242724]/45">—</span>
        <span>{formatSek(maxValue)}</span>
      </div>

      {/* Visual track */}
      <div className="relative h-1.5 bg-[#E9E1D5] rounded-full">
        <div
          className="absolute h-full bg-[#183D32] rounded-full"
          style={{
            left: `${minPercent}%`,
            right: `${100 - maxPercent}%`,
          }}
        />
      </div>

      {/* Accessible independent sliders for clean keyboard & touch control */}
      <div className="grid grid-cols-2 gap-3 pt-1">
        <div>
          <label
            htmlFor="price-min"
            className="block text-[11px] text-[#242724]/60 mb-1"
          >
            Minpris / person
          </label>
          <input
            id="price-min"
            type="range"
            min={minLimit}
            max={maxLimit - step}
            step={step}
            value={minValue}
            onChange={(e) => handleMinChange(Number(e.target.value))}
            className="resanord-range w-full h-5"
          />
        </div>
        <div>
          <label
            htmlFor="price-max"
            className="block text-[11px] text-[#242724]/60 mb-1"
          >
            Maxpris / person
          </label>
          <input
            id="price-max"
            type="range"
            min={minLimit + step}
            max={maxLimit}
            step={step}
            value={maxValue}
            onChange={(e) => handleMaxChange(Number(e.target.value))}
            className="resanord-range w-full h-5"
          />
        </div>
      </div>
    </div>
  );
}
