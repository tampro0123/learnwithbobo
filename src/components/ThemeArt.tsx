import React, { useState } from 'react';
import { AppTheme, ThemeMotif } from '../lib/themes';

export function ThemeSvgPortrait({
  motif,
  className = 'w-full h-full',
}: {
  motif: ThemeMotif;
  className?: string;
}) {
  switch (motif) {
    case 'jade':
      return (
        <svg viewBox="0 0 240 240" className={className} role="img" aria-label="Minh họa Quan Vũ">
          <defs>
            <linearGradient id="qv-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#D1FAE5" />
              <stop offset="55%" stopColor="#FEF3C7" />
              <stop offset="100%" stopColor="#A7F3D0" />
            </linearGradient>
          </defs>
          <rect width="240" height="240" fill="url(#qv-bg)" />
          {/* Golden auspicious clouds */}
          <path d="M22 62c0-10 8-18 18-18 4-9 18-10 24-2 8-2 16 4 16 12s-6 14-14 14H36c-8 0-14-2-14-6z" fill="#FDE68A" opacity="0.8" />
          <path d="M168 78c0-8 7-14 15-14 3-7 14-8 19-1 6-2 13 3 13 9s-5 11-11 11h-24c-7 0-12-1-12-5z" fill="#FDE68A" opacity="0.75" />
          {/* Imperial jade robe */}
          <path d="M62 232c6-48 26-72 58-72s52 24 58 72H62z" fill="#047857" stroke="#064E3B" strokeWidth="4" />
          <path d="M120 160l-22 36 22 22 22-22-22-36z" fill="#FBBF24" stroke="#B45309" strokeWidth="3" />
          <path d="M84 186l36 24 36-24" fill="none" stroke="#FDE047" strokeWidth="5" strokeLinecap="round" />
          {/* Crimson silk scarf */}
          <path d="M74 176c14 12 30 16 46 16s32-4 46-16l6 14c-16 12-34 18-52 18s-36-6-52-18l6-14z" fill="#DC2626" stroke="#991B1B" strokeWidth="3" />
          {/* Soft chibi face */}
          <circle cx="120" cy="116" r="46" fill="#FCD9BD" stroke="#92400E" strokeWidth="4" />
          {/* Gentle rosy cheeks */}
          <ellipse cx="90" cy="122" rx="11" ry="7" fill="#FCA5A5" opacity="0.75" />
          <ellipse cx="150" cy="122" rx="11" ry="7" fill="#FCA5A5" opacity="0.75" />
          {/* Cute emerald scholarly hat */}
          <path d="M68 96c4-32 24-48 52-48s48 16 52 48c-16-8-34-12-52-12s-36 4-52 12z" fill="#059669" stroke="#064E3B" strokeWidth="4" />
          <path d="M68 96c16-10 34-14 52-14s36 4 52 14v12c-16-8-34-12-52-12s-36 4-52 12V96z" fill="#FBBF24" stroke="#B45309" strokeWidth="3" />
          {/* Golden gem emblem on hat */}
          <circle cx="120" cy="76" r="10" fill="#DC2626" stroke="#FDE047" strokeWidth="4" />
          {/* Expressive phoenix eyes */}
          <path d="M96 106q8-6 16 0" fill="none" stroke="#1F2937" strokeWidth="4" strokeLinecap="round" />
          <path d="M128 106q8-6 16 0" fill="none" stroke="#1F2937" strokeWidth="4" strokeLinecap="round" />
          <circle cx="104" cy="115" r="5" fill="#1F2937" />
          <circle cx="136" cy="115" r="5" fill="#1F2937" />
          <circle cx="106" cy="113" r="2" fill="#FFFFFF" />
          <circle cx="138" cy="113" r="2" fill="#FFFFFF" />
          {/* Cute smiling beard */}
          <path d="M104 134c0 16 6 38 16 42 10-4 16-26 16-42-8 6-24 6-32 0z" fill="#1F2937" />
          <path d="M110 128q10 7 20 0" fill="none" stroke="#991B1B" strokeWidth="3.5" strokeLinecap="round" />
          {/* Small jade dragon crescent staff decoration */}
          <circle cx="192" cy="148" r="14" fill="#10B981" stroke="#FDE047" strokeWidth="4" />
          <path d="M192 162v58" stroke="#D97706" strokeWidth="6" strokeLinecap="round" />
          <circle cx="192" cy="148" r="6" fill="#FEF3C7" />
        </svg>
      );

    case 'crown':
      return (
        <svg viewBox="0 0 240 240" className={className} role="img" aria-label="Minh họa Công chúa kẹo ngọt">
          <defs>
            <linearGradient id="pr-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FCE7F3" />
              <stop offset="50%" stopColor="#F3E8FF" />
              <stop offset="100%" stopColor="#FEF9C3" />
            </linearGradient>
          </defs>
          <rect width="240" height="240" fill="url(#pr-bg)" />
          {/* Fluffy pastel clouds */}
          <circle cx="48" cy="188" r="34" fill="#FFFFFF" opacity="0.88" />
          <circle cx="88" cy="196" r="28" fill="#FFFFFF" opacity="0.88" />
          <circle cx="196" cy="184" r="36" fill="#FFFFFF" opacity="0.88" />
          <circle cx="156" cy="196" r="28" fill="#FFFFFF" opacity="0.88" />
          {/* Sparkle stars */}
          <path d="M52 62l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="#FBBF24" />
          <path d="M188 74l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#E879F9" />
          <path d="M168 42l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5z" fill="#38BDF8" />
          {/* Golden princess crown */}
          <path d="M62 152L46 86l46 28L120 62l28 52 46-28-16 66H62z" fill="#FACC15" stroke="#B45309" strokeWidth="5" strokeLinejoin="round" />
          <rect x="62" y="148" width="116" height="20" rx="10" fill="#FDE047" stroke="#B45309" strokeWidth="4" />
          {/* Crown jewels */}
          <circle cx="120" cy="126" r="14" fill="#EC4899" stroke="#FFFFFF" strokeWidth="4" />
          <circle cx="84" cy="134" r="8" fill="#C026D3" stroke="#FFFFFF" strokeWidth="3" />
          <circle cx="156" cy="134" r="8" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="3" />
          <circle cx="46" cy="84" r="8" fill="#FFFFFF" stroke="#B45309" strokeWidth="3" />
          <circle cx="120" cy="60" r="10" fill="#F472B6" stroke="#B45309" strokeWidth="3" />
          <circle cx="194" cy="84" r="8" fill="#FFFFFF" stroke="#B45309" strokeWidth="3" />
          {/* Sweet cute eyes on crown band? Keep classic regal smiling heart below */}
          <path d="M120 202s-22-14-22-26a12 12 0 0122-6 12 12 0 0122 6c0 12-22 26-22 26z" fill="#F472B6" stroke="#BE185D" strokeWidth="3" />
        </svg>
      );

    case 'sakura':
      return (
        <svg viewBox="0 0 240 240" className={className} role="img" aria-label="Minh họa Hoa anh đào">
          <defs>
            <linearGradient id="sk-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFE4E6" />
              <stop offset="60%" stopColor="#FFF7F9" />
              <stop offset="100%" stopColor="#FBCFE8" />
            </linearGradient>
          </defs>
          <rect width="240" height="240" fill="url(#sk-bg)" />
          {/* Soft sun halo */}
          <circle cx="120" cy="120" r="78" fill="#FFFFFF" opacity="0.65" />
          {/* Delicate branch */}
          <path d="M-8 176 Q74 138 148 86 T248 48" fill="none" stroke="#9F1239" strokeWidth="8" strokeLinecap="round" opacity="0.55" />
          {/* Big happy center sakura flower */}
          <g transform="translate(120 120)">
            {[0, 72, 144, 216, 288].map((deg) => (
              <path
                key={deg}
                transform={`rotate(${deg})`}
                d="M0 0 C-26 -24 -30 -64 -6 -66 L0 -54 L6 -66 C30 -64 26 -24 0 0z"
                fill="#FDA4AF"
                stroke="#E11D48"
                strokeWidth="3"
              />
            ))}
            <circle cx="0" cy="0" r="22" fill="#FFF1F2" stroke="#FB7185" strokeWidth="3" />
            {/* Cute smiling blossom face */}
            <circle cx="-7" cy="-2" r="3" fill="#881337" />
            <circle cx="7" cy="-2" r="3" fill="#881337" />
            <path d="M-5 6q5 5 10 0" fill="none" stroke="#881337" strokeWidth="2.8" strokeLinecap="round" />
            <circle cx="-13" cy="4" r="3.5" fill="#F472B6" opacity="0.6" />
            <circle cx="13" cy="4" r="3.5" fill="#F472B6" opacity="0.6" />
          </g>
          {/* Floating small petals */}
          <path d="M46 68c8-12 22-8 18 4-2 8-12 12-18 6-4-4-3-8 0-10z" fill="#F9A8D4" />
          <path d="M188 158c8-12 22-8 18 4-2 8-12 12-18 6-4-4-3-8 0-10z" fill="#FB7185" opacity="0.7" />
          <path d="M62 186c7-10 18-7 15 3-2 7-10 10-15 5-3-3-2-6 0-8z" fill="#FDA4AF" />
          <circle cx="182" cy="64" r="14" fill="#FBCFE8" stroke="#F472B6" strokeWidth="2" />
          <circle cx="182" cy="64" r="5" fill="#FEF08A" />
        </svg>
      );

    case 'unicorn':
      return (
        <svg viewBox="0 0 240 240" className={className} role="img" aria-label="Minh họa Kỳ lân mơ mộng">
          <defs>
            <linearGradient id="un-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#EDE9FE" />
              <stop offset="50%" stopColor="#CFFAFE" />
              <stop offset="100%" stopColor="#FCE7F3" />
            </linearGradient>
          </defs>
          <rect width="240" height="240" fill="url(#un-bg)" />
          {/* Pastel rainbow arc */}
          <path d="M26 168 A94 94 0 0 1 214 168" fill="none" stroke="#F472B6" strokeWidth="14" strokeLinecap="round" opacity="0.75" />
          <path d="M40 168 A80 80 0 0 1 200 168" fill="none" stroke="#FDE047" strokeWidth="12" strokeLinecap="round" opacity="0.8" />
          <path d="M54 168 A66 66 0 0 1 186 168" fill="none" stroke="#67E8F9" strokeWidth="12" strokeLinecap="round" opacity="0.85" />
          {/* Golden unicorn horn */}
          <polygon points="120,26 106,86 134,86" fill="#FACC15" stroke="#B45309" strokeWidth="4" strokeLinejoin="round" />
          <line x1="112" y1="62" x2="128" y2="56" stroke="#B45309" strokeWidth="3" />
          <line x1="109" y1="74" x2="131" y2="68" stroke="#B45309" strokeWidth="3" />
          {/* Cute ears */}
          <path d="M84 96L72 62l32 22z" fill="#FFFFFF" stroke="#A78BFA" strokeWidth="4" strokeLinejoin="round" />
          <path d="M156 96l12-34-32 22z" fill="#FFFFFF" stroke="#A78BFA" strokeWidth="4" strokeLinejoin="round" />
          {/* Rainbow bangs */}
          <path d="M86 88c14-14 38-14 54-2-10 10-20 14-34 14-10 0-16-4-20-12z" fill="#F472B6" />
          <path d="M104 82c16-10 34-6 46 8-14 8-28 8-40 2z" fill="#A78BFA" />
          {/* Unicorn face */}
          <circle cx="120" cy="134" r="48" fill="#FFFFFF" stroke="#C4B5FD" strokeWidth="5" />
          {/* Sleepy happy eyelashes */}
          <path d="M92 128q10 10 20 0" fill="none" stroke="#5B21B6" strokeWidth="4" strokeLinecap="round" />
          <path d="M128 128q10 10 20 0" fill="none" stroke="#5B21B6" strokeWidth="4" strokeLinecap="round" />
          {/* Rosy cheeks & smile */}
          <ellipse cx="88" cy="144" rx="10" ry="6" fill="#F9A8D4" opacity="0.8" />
          <ellipse cx="152" cy="144" rx="10" ry="6" fill="#F9A8D4" opacity="0.8" />
          <path d="M112 152q8 7 16 0" fill="none" stroke="#DB2777" strokeWidth="3.5" strokeLinecap="round" />
          {/* Cloud pillow */}
          <circle cx="62" cy="196" r="24" fill="#FFFFFF" />
          <circle cx="96" cy="204" r="22" fill="#FFFFFF" />
          <circle cx="144" cy="204" r="22" fill="#FFFFFF" />
          <circle cx="178" cy="196" r="24" fill="#FFFFFF" />
          <rect x="62" y="186" width="116" height="36" fill="#FFFFFF" />
        </svg>
      );

    case 'strawberry':
      return (
        <svg viewBox="0 0 240 240" className={className} role="img" aria-label="Minh họa Dâu tây ngọt ngào">
          <defs>
            <linearGradient id="st-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFE4E6" />
              <stop offset="55%" stopColor="#FFFBEB" />
              <stop offset="100%" stopColor="#D1FAE5" />
            </linearGradient>
          </defs>
          <rect width="240" height="240" fill="url(#st-bg)" />
          {/* Tiny gingham polka dots */}
          <circle cx="42" cy="54" r="8" fill="#FDA4AF" opacity="0.45" />
          <circle cx="198" cy="60" r="10" fill="#A7F3D0" opacity="0.55" />
          <circle cx="48" cy="186" r="10" fill="#FDE68A" opacity="0.6" />
          {/* Little daisy flower */}
          <g transform="translate(188 176)">
            {[0, 60, 120, 180, 240, 300].map((d) => (
              <ellipse key={d} transform={`rotate(${d})`} cx="0" cy="-12" rx="6" ry="9" fill="#FFFFFF" />
            ))}
            <circle cx="0" cy="0" r="7" fill="#FACC15" />
          </g>
          {/* Cute plump strawberry body */}
          <path
            d="M120 74 C166 74 182 108 170 150 C158 190 136 208 120 208 C104 208 82 190 70 150 C58 108 74 74 120 74z"
            fill="#FB7185"
            stroke="#BE123C"
            strokeWidth="5"
          />
          {/* Mint leafy cap */}
          <path d="M120 46c-4 14-8 22-8 26h16c0-4-4-12-8-26z" fill="#059669" />
          <path d="M72 86c16-18 32-16 48-6 16-10 32-12 48 6-14 10-28 8-36 2-8 14-16 14-24 0-8 6-22 8-36-2z" fill="#10B981" stroke="#047857" strokeWidth="4" strokeLinejoin="round" />
          {/* Strawberry seeds */}
          <ellipse cx="88" cy="168" rx="3" ry="5" fill="#FEF08A" />
          <ellipse cx="152" cy="168" rx="3" ry="5" fill="#FEF08A" />
          <ellipse cx="120" cy="186" rx="3" ry="5" fill="#FEF08A" />
          <ellipse cx="82" cy="118" rx="3" ry="5" fill="#FEF08A" />
          <ellipse cx="158" cy="118" rx="3" ry="5" fill="#FEF08A" />
          {/* Cute happy face */}
          <circle cx="102" cy="136" r="7" fill="#4C0519" />
          <circle cx="138" cy="136" r="7" fill="#4C0519" />
          <circle cx="104" cy="133" r="2.5" fill="#FFFFFF" />
          <circle cx="140" cy="133" r="2.5" fill="#FFFFFF" />
          <ellipse cx="86" cy="148" rx="9" ry="5" fill="#FDA4AF" />
          <ellipse cx="154" cy="148" rx="9" ry="5" fill="#FDA4AF" />
          <path d="M110 150q10 10 20 0" fill="none" stroke="#4C0519" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 240 240" className={className} role="img" aria-label="Biểu tượng chủ đề">
          <rect width="240" height="240" fill="#FEF9C3" />
          <circle cx="120" cy="120" r="64" fill="#FDE047" />
        </svg>
      );
  }
}

export function ThemeAvatar({
  theme,
  className = 'w-full h-full object-cover',
}: {
  theme: AppTheme;
  className?: string;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  if (theme.avatarImage && !imgFailed) {
    return (
      <img
        src={theme.avatarImage}
        alt={`Nhân vật ${theme.companionName}`}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={className}
      />
    );
  }

  return <ThemeSvgPortrait motif={theme.motif} className="w-full h-full" />;
}

export function ThemeBackdropMotifs({ motif }: { motif: ThemeMotif }) {
  const colorMap: Record<ThemeMotif, string> = {
    bear: '#F59E0B',
    bell: '#0EA5E9',
    strawhat: '#DC2626',
    bamboo: '#10B981',
    jade: '#059669',
    lantern: '#DB2777',
    plush: '#14B8A6',
    bow: '#E11D48',
    crown: '#C026D3',
    sakura: '#FB7185',
    unicorn: '#8B5CF6',
    strawberry: '#F43F5E',
  };

  const c = colorMap[motif];

  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden z-0 opacity-[0.07]"
      aria-hidden="true"
    >
      <svg className="absolute top-24 left-6 w-20 h-20 animate-float-slow" viewBox="0 0 64 64" fill={c}>
        {motif === 'bell' ? (
          <g>
            <circle cx="32" cy="32" r="24" />
            <rect x="8" y="28" width="48" height="6" rx="3" fill="#FFF" />
            <circle cx="32" cy="40" r="6" fill="#FFF" />
          </g>
        ) : motif === 'bow' ? (
          <path d="M32 30C20 12 4 14 4 32s16 20 28 2c12 18 28 16 28-2S44 12 32 30z" />
        ) : motif === 'sakura' || motif === 'lantern' ? (
          <path d="M32 8c10 0 10 16 2 22 10-4 22 2 18 12s-16 8-20 0c-4 10-16 10-20 0s8-16 18-12C22 24 22 8 32 8z" />
        ) : motif === 'bamboo' ? (
          <path d="M22 6h8v52h-8zM36 14h8v44h-8z" />
        ) : motif === 'crown' ? (
          <path d="M8 46L4 18l16 12 12-18 12 18 16-12-4 28H8z" />
        ) : (
          <path d="M32 6l7.6 15.4L56 23.8l-12 11.7 2.8 16.5L32 44.2 17.2 52l2.8-16.5L8 23.8l16.4-2.4z" />
        )}
      </svg>

      <svg className="absolute top-1/2 right-8 w-24 h-24 animate-float-gentle" viewBox="0 0 64 64" fill={c}>
        {motif === 'strawberry' || motif === 'bow' || motif === 'plush' ? (
          <path d="M32 54S8 38 8 22a14 14 0 0124-9 14 14 0 0124 9c0 16-24 32-24 32z" />
        ) : motif === 'strawhat' ? (
          <g>
            <ellipse cx="32" cy="40" rx="28" ry="8" />
            <path d="M16 40a16 16 0 0132 0H16z" />
          </g>
        ) : (
          <path d="M32 6l7.6 15.4L56 23.8l-12 11.7 2.8 16.5L32 44.2 17.2 52l2.8-16.5L8 23.8l16.4-2.4z" />
        )}
      </svg>

      <svg className="absolute bottom-20 left-1/3 w-16 h-16 animate-float-slow" viewBox="0 0 64 64" fill={c}>
        <circle cx="32" cy="32" r="22" />
      </svg>
    </div>
  );
}
