import React from 'react';

export const CurvedWaveDivider: React.FC<{
  fillColor: string;
  strokeColor?: string;
  flip?: boolean;
  className?: string;
}> = ({ fillColor, strokeColor = '#B88D44', flip = false, className = '' }) => (
  <div
    className={`w-full overflow-hidden leading-none pointer-events-none select-none ${
      flip ? 'rotate-180' : ''
    } ${className}`}
    aria-hidden="true"
  >
    <svg
      viewBox="0 0 1440 96"
      preserveAspectRatio="none"
      className="w-full h-12 sm:h-20 block"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M0,48 C260,92 480,10 760,44 C1040,78 1240,18 1440,36 L1440,96 L0,96 Z"
        fill={fillColor}
      />
      <path
        d="M0,48 C260,92 480,10 760,44 C1040,78 1240,18 1440,36"
        fill="none"
        stroke={strokeColor}
        strokeOpacity="0.48"
        strokeWidth="1.4"
      />
    </svg>
  </div>
);

export const BotanicalBirchBranchLeft: React.FC<{ className?: string }> = ({
  className = 'w-44 h-64',
}) => (
  <svg
    viewBox="0 0 200 280"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Main curving stem */}
    <path
      d="M-10 20C32 68 58 134 52 252"
      stroke="#3F5C36"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M28 84C68 78 98 62 126 36"
      stroke="#4E6F40"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
    <path
      d="M44 136C82 132 114 118 140 96"
      stroke="#4E6F40"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
    <path
      d="M52 186C84 188 108 176 128 158"
      stroke="#4E6F40"
      strokeWidth="1.3"
      strokeLinecap="round"
    />
    {/* Rich emerald, sage, and sunlit amber botanical leaves */}
    {[
      { d: 'M126 36C112 18 134 2 152 16C146 34 136 38 126 36Z', fill: '#4E7D44', op: 0.9 },
      { d: 'M94 64C78 44 94 24 112 36C112 52 104 62 94 64Z', fill: '#2F5932', op: 0.92 },
      { d: 'M62 76C54 54 72 42 84 56C80 70 70 76 62 76Z', fill: '#7FA153', op: 0.85 },
      { d: 'M140 96C136 74 158 64 170 82C162 96 150 98 140 96Z', fill: '#3E6E3B', op: 0.88 },
      { d: 'M106 122C94 100 112 86 126 102C122 116 114 122 106 122Z', fill: '#5F8C4A', op: 0.9 },
      { d: 'M72 134C64 114 80 102 92 116C88 128 80 134 72 134Z', fill: '#C8923E', op: 0.72 },
      { d: 'M128 158C124 138 144 132 154 148C146 160 136 160 128 158Z', fill: '#4E7D44', op: 0.82 },
      { d: 'M36 168C16 154 18 134 38 138C46 150 42 162 36 168Z', fill: '#2F5932', op: 0.85 },
      { d: 'M46 218C26 206 28 186 48 190C54 202 52 212 46 218Z', fill: '#C8923E', op: 0.65 },
    ].map((leaf, idx) => (
      <path
        key={idx}
        d={leaf.d}
        fill={leaf.fill}
        fillOpacity={leaf.op}
        stroke="#223820"
        strokeOpacity="0.4"
        strokeWidth="0.7"
      />
    ))}
  </svg>
);

export const BotanicalBirchBranchRight: React.FC<{ className?: string }> = ({
  className = 'w-44 h-64',
}) => (
  <BotanicalBirchBranchLeft className={`${className} -scale-x-100`} />
);
