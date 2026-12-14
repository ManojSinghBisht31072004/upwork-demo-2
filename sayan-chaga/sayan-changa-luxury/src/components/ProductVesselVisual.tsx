import React, { useState } from 'react';
import { VesselStyle } from '../data/products';
import { MEDIA } from '../data/media';
import { SayanTreeEmblem } from './BotanicalArtwork';

export const SafeEditorialImage: React.FC<{
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}> = ({ src, alt, className = 'w-full h-full object-cover', fallbackLabel = 'Sayan Chaga' }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full bg-[#172820] flex flex-col items-center justify-center p-6 text-center border border-[#A58B5E]/20">
        <SayanTreeEmblem className="w-10 h-10 mb-3 opacity-75" />
        <span className="font-serif text-lg text-[#F3EFE5]/80">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      loading="lazy"
    />
  );
};

interface ProductVesselVisualProps {
  vesselStyle: VesselStyle;
  productName: string;
  subtitle?: string;
  tone?: 'light' | 'dark';
  className?: string;
}

/**
 * Art-directed studio vessel presentation with rich amber-honey glass, emerald & gold botanical accents.
 */
export const ProductVesselVisual: React.FC<ProductVesselVisualProps> = ({
  vesselStyle,
  productName,
  subtitle = 'Siberian Birch Extract',
  tone = 'dark',
  className = '',
}) => {
  const isLight = tone === 'light';

  const shortLabel =
    vesselStyle === 'amber-jar'
      ? 'PURE EXTRACT POWDER'
      : vesselStyle === 'tea-box'
      ? 'WILD CHAGA TEA'
      : vesselStyle === 'capsule-bottle'
      ? 'EXTRACT CAPSULES'
      : vesselStyle === 'dropper-bottle'
      ? 'DUAL LIQUID EXTRACT'
      : vesselStyle === 'cream-jar'
      ? 'RECOVERY CREAM'
      : vesselStyle === 'oil-bottle'
      ? 'BIRCH BODY OIL'
      : vesselStyle === 'kraft-pouch'
      ? 'RESERVE POUCH'
      : 'RAW CHUNKS';

  if (vesselStyle === 'raw-chunks') {
    return (
      <div
        className={`relative overflow-hidden ${
          isLight ? 'bg-transparent flex items-center justify-center p-4' : 'bg-[#101B17]'
        } ${className}`}
      >
        {isLight ? (
          <div className="relative w-full h-full flex items-center justify-center">
            <div className="w-44 h-44 rounded-full overflow-hidden shadow-lg border-2 border-[#C8923E]/60">
              <SafeEditorialImage
                src={MEDIA.macroBark}
                alt={productName}
                className="w-full h-full object-cover brightness-110 saturate-[1.25] transition-transform duration-500 group-hover:scale-105"
                fallbackLabel={productName}
              />
            </div>
          </div>
        ) : (
          <>
            <SafeEditorialImage
              src={MEDIA.macroBark}
              alt={productName}
              className="w-full h-full object-cover brightness-110 saturate-[1.22] transition-transform duration-500 group-hover:scale-105"
              fallbackLabel={productName}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#101B17]/70 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[10px] tracking-[0.18em] uppercase text-[#D8CBB6]/90 font-mono">
              <span>Wild Sclerotia</span>
              <span>Sayan Taiga</span>
            </div>
          </>
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden flex items-center justify-center p-6 ${
        isLight ? 'bg-transparent' : 'bg-[#101B17]'
      } ${className}`}
    >
      {!isLight ? (
        <>
          <SafeEditorialImage
            src={MEDIA.heroForest}
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-35 scale-110 blur-[1px] saturate-125"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#101B17]/78 via-[#172820]/65 to-[#101B17]/92" />
          <div className="absolute bottom-7 w-36 h-4 rounded-full bg-black/70 blur-md" />
        </>
      ) : (
        <>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_54%,rgba(200,146,62,0.14),rgba(78,125,68,0.06),transparent_70%)]" />
          <svg
            viewBox="0 0 240 160"
            fill="none"
            className="absolute bottom-2 w-52 h-32 opacity-75 pointer-events-none"
            aria-hidden="true"
          >
            <path
              d="M30 124C38 98 62 84 78 92C68 112 48 122 30 124Z"
              fill="#4E7D44"
              fillOpacity="0.65"
            />
            <path
              d="M52 130C62 110 82 104 94 112C82 126 66 132 52 130Z"
              fill="#C8923E"
              fillOpacity="0.45"
            />
            <path
              d="M210 124C200 98 176 86 162 94C172 112 192 122 210 124Z"
              fill="#3E6E3B"
              fillOpacity="0.65"
            />
            <path
              d="M188 130C178 110 158 104 146 112C158 126 174 132 188 130Z"
              fill="#7FA153"
              fillOpacity="0.55"
            />
            <ellipse cx="120" cy="134" rx="56" ry="8" fill="#172820" fillOpacity="0.18" />
          </svg>
        </>
      )}

      {/* Bespoke Sayan Chaga Packaging Vessels */}
      {vesselStyle === 'amber-jar' && (
        <div className="relative z-10 flex flex-col items-center transition-transform duration-300 group-hover:-translate-y-1">
          <div className="w-28 h-5 rounded-t-sm bg-gradient-to-r from-[#1a1917] via-[#3d3830] to-[#141311] border-b border-[#C8923E]/50 shadow-md" />
          <div className="w-32 h-32 rounded-b-lg bg-gradient-to-br from-[#8F4D16] via-[#4A2508] to-[#1C0D03] border border-[#C8923E]/40 shadow-xl flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-y-0 left-2 w-2.5 bg-amber-200/20 blur-[2px]" />
            <div className="w-full mx-1.5 py-2.5 px-2 bg-[#173225] border-y border-[#C8923E]/70 flex flex-col items-center text-center">
              <SayanTreeEmblem className="w-6 h-6 mb-1" />
              <span className="font-serif text-[11px] tracking-[0.18em] text-[#F3EFE5] leading-tight">
                SAYAN CHAGA
              </span>
              <span className="text-[7px] tracking-[0.14em] uppercase text-[#D6AA5B] mt-0.5">
                {shortLabel}
              </span>
            </div>
          </div>
        </div>
      )}

      {vesselStyle === 'tea-box' && (
        <div className="relative z-10 flex flex-col items-center transition-transform duration-300 group-hover:-translate-y-1">
          <div className="w-28 h-36 rounded-[3px] bg-gradient-to-br from-[#DFBE86] via-[#C69C5E] to-[#9E753F] border border-[#292722]/20 shadow-xl flex flex-col items-center justify-between py-4 px-3 relative">
            <div className="w-full h-px bg-[#172820]/25" />
            <div className="flex flex-col items-center text-center">
              <SayanTreeEmblem className="w-7 h-7 mb-1.5" />
              <span className="font-serif text-xs tracking-[0.2em] text-[#172820] font-semibold">
                SAYAN
              </span>
              <span className="font-serif text-[10px] tracking-[0.22em] text-[#172820]">
                CHAGA
              </span>
              <span className="text-[7px] tracking-[0.14em] uppercase text-[#173225] mt-2 font-medium">
                {shortLabel}
              </span>
            </div>
            <div className="w-full h-px bg-[#172820]/25" />
          </div>
        </div>
      )}

      {vesselStyle === 'capsule-bottle' && (
        <div className="relative z-10 flex flex-col items-center transition-transform duration-300 group-hover:-translate-y-1">
          <div className="w-16 h-5 rounded-t-sm bg-gradient-to-r from-[#1c1b18] via-[#3a362e] to-[#151412] border-b border-[#C8923E]/40" />
          <div className="w-20 h-3 bg-gradient-to-b from-[#7A4112] to-[#3B1E07] rounded-t-lg" />
          <div className="w-24 h-28 rounded-b-md bg-gradient-to-br from-[#844715] via-[#402008] to-[#170B02] border border-[#C8923E]/35 shadow-xl flex items-center justify-center relative">
            <div className="absolute inset-y-0 left-1.5 w-1.5 bg-amber-200/20 blur-[2px]" />
            <div className="w-full py-2.5 px-1.5 bg-[#FAF7F0] border-y border-[#C8923E]/75 flex flex-col items-center text-center">
              <SayanTreeEmblem className="w-5 h-5 mb-1" />
              <span className="font-serif text-[10px] tracking-[0.16em] text-[#172820] font-semibold">
                SAYAN CHAGA
              </span>
              <span className="text-[6.5px] tracking-[0.12em] uppercase text-[#3E6E3B] mt-0.5 font-medium">
                {shortLabel}
              </span>
            </div>
          </div>
        </div>
      )}

      {vesselStyle === 'dropper-bottle' && (
        <div className="relative z-10 flex flex-col items-center transition-transform duration-300 group-hover:-translate-y-1">
          <div className="w-5 h-5 rounded-t-full bg-[#1b1a17]" />
          <div className="w-9 h-4 bg-[#2c2a26] border-b border-[#C8923E]/40" />
          <div className="w-16 h-28 rounded-t-xl rounded-b-md bg-gradient-to-br from-[#8D4C15] via-[#422108] to-[#160A02] border border-[#C8923E]/35 shadow-xl flex items-center justify-center relative">
            <div className="absolute inset-y-2 left-1.5 w-1.5 bg-amber-200/25 blur-[1.5px]" />
            <div className="w-full py-2.5 px-1 bg-[#173225] border-y border-[#C8923E]/65 flex flex-col items-center text-center">
              <SayanTreeEmblem className="w-5 h-5 mb-1" />
              <span className="font-serif text-[9px] tracking-[0.16em] text-[#F3EFE5]">SAYAN</span>
              <span className="text-[6px] tracking-[0.12em] uppercase text-[#D6AA5B] mt-0.5">
                DUAL TINCTURE
              </span>
            </div>
          </div>
        </div>
      )}

      {vesselStyle === 'cream-jar' && (
        <div className="relative z-10 flex flex-col items-center transition-transform duration-300 group-hover:-translate-y-1">
          <div className="w-30 h-5 rounded-t-sm bg-gradient-to-r from-[#23211d] via-[#3e3931] to-[#181714] border-b border-[#C8923E]/50" />
          <div className="w-32 h-24 rounded-b-md bg-gradient-to-br from-[#7B4517] via-[#3A1E08] to-[#160B03] border border-[#C8923E]/35 shadow-xl flex items-center justify-center relative">
            <div className="w-full mx-2 py-2 px-2 bg-[#FAF7F0] border-y border-[#C8923E]/65 flex flex-col items-center text-center">
              <SayanTreeEmblem className="w-5 h-5 mb-0.5" />
              <span className="font-serif text-[10px] tracking-[0.16em] text-[#172820] font-semibold">
                SAYAN CHAGA
              </span>
              <span className="text-[6.5px] tracking-[0.12em] uppercase text-[#3E6E3B] font-medium">
                {shortLabel}
              </span>
            </div>
          </div>
        </div>
      )}

      {(vesselStyle === 'oil-bottle' || vesselStyle === 'kraft-pouch') && (
        <div className="relative z-10 flex flex-col items-center transition-transform duration-300 group-hover:-translate-y-1">
          <div className="w-10 h-5 rounded-t-sm bg-[#23211d] border-b border-[#C8923E]/45" />
          <div className="w-22 h-32 rounded-t-2xl rounded-b-md bg-gradient-to-br from-[#894E18] via-[#3E2009] to-[#170B03] border border-[#C8923E]/35 shadow-xl flex items-center justify-center relative">
            <div className="w-full py-2.5 px-2 bg-[#173225] border-y border-[#C8923E]/65 flex flex-col items-center text-center">
              <SayanTreeEmblem className="w-5 h-5 mb-1" />
              <span className="font-serif text-[10px] tracking-[0.16em] text-[#F3EFE5]">SAYAN</span>
              <span className="text-[6.5px] tracking-[0.12em] uppercase text-[#D6AA5B] mt-0.5">
                {subtitle.split(' ').slice(0, 2).join(' ')}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
