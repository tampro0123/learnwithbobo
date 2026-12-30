import React from 'react';
import { StickerItem } from '../lib/types';

export type CountingKind =
  | 'apple'
  | 'bunny'
  | 'cat'
  | 'star'
  | 'strawberry'
  | 'flower'
  | 'duck'
  | 'fish'
  | 'carrot'
  | 'butterfly'
  | 'cookie'
  | 'balloon';

export function CountingItemSvg({
  kind,
  className = 'w-14 h-14',
}: {
  kind: CountingKind;
  className?: string;
}) {
  switch (kind) {
    case 'apple':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <path d="M40 22 C41 12 49 8 54 11 C50 18 44 21 40 22Z" fill="#4ADE80" stroke="#16A34A" strokeWidth="2" />
          <path d="M39 23 Q37 12 34 10" stroke="#78350F" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M40 24 C24 19 14 33 18 52 C21 67 34 73 40 69 C46 73 59 67 62 52 C66 33 56 19 40 24Z" fill="#F43F5E" />
          <ellipse cx="29" cy="36" rx="5" ry="9" fill="#FDA4AF" opacity="0.6" transform="rotate(-18 29 36)" />
          <circle cx="32" cy="48" r="2.8" fill="#1E293B" />
          <circle cx="48" cy="48" r="2.8" fill="#1E293B" />
          <circle cx="33" cy="47" r="1" fill="#FFF" />
          <circle cx="49" cy="47" r="1" fill="#FFF" />
          <path d="M36 55 Q40 59 44 55" stroke="#881337" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          <ellipse cx="25" cy="53" rx="3.5" ry="2.2" fill="#FB7185" opacity="0.7" />
          <ellipse cx="55" cy="53" rx="3.5" ry="2.2" fill="#FB7185" opacity="0.7" />
        </svg>
      );
    case 'bunny':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <ellipse cx="28" cy="22" rx="8" ry="18" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" transform="rotate(-10 28 22)" />
          <ellipse cx="28" cy="23" rx="4" ry="11" fill="#FBCFE8" transform="rotate(-10 28 23)" />
          <ellipse cx="52" cy="22" rx="8" ry="18" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" transform="rotate(10 52 22)" />
          <ellipse cx="52" cy="23" rx="4" ry="11" fill="#FBCFE8" transform="rotate(10 52 23)" />
          <circle cx="40" cy="48" r="24" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2.5" />
          <circle cx="31" cy="46" r="3.4" fill="#1E293B" />
          <circle cx="49" cy="46" r="3.4" fill="#1E293B" />
          <circle cx="32" cy="45" r="1.2" fill="#FFF" />
          <circle cx="50" cy="45" r="1.2" fill="#FFF" />
          <ellipse cx="40" cy="52" rx="3.8" ry="2.8" fill="#F472B6" />
          <path d="M35 58 Q40 62 45 58" stroke="#64748B" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <ellipse cx="24" cy="53" rx="4.5" ry="2.8" fill="#FBCFE8" />
          <ellipse cx="56" cy="53" rx="4.5" ry="2.8" fill="#FBCFE8" />
        </svg>
      );
    case 'cat':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <path d="M18 36 L14 14 L34 26 Z" fill="#FDBA74" stroke="#EA580C" strokeWidth="2" strokeLinejoin="round" />
          <path d="M62 36 L66 14 L46 26 Z" fill="#FDBA74" stroke="#EA580C" strokeWidth="2" strokeLinejoin="round" />
          <path d="M21 31 L18 20 L29 27 Z" fill="#FECACA" />
          <path d="M59 31 L62 20 L51 27 Z" fill="#FECACA" />
          <ellipse cx="40" cy="47" rx="25" ry="22" fill="#FED7AA" stroke="#F97316" strokeWidth="2" />
          <path d="M34 27 L36 35 M40 26 L40 34 M46 27 L44 35" stroke="#EA580C" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="31" cy="46" r="3.2" fill="#1E293B" />
          <circle cx="49" cy="46" r="3.2" fill="#1E293B" />
          <circle cx="32" cy="45" r="1.1" fill="#FFF" />
          <circle cx="50" cy="45" r="1.1" fill="#FFF" />
          <polygon points="40,51 36.5,55 43.5,55" fill="#F472B6" />
          <path d="M35 58 Q40 62 45 58" stroke="#9A3412" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <path d="M14 48 L24 50 M13 54 L23 54 M66 48 L56 50 M67 54 L57 54" stroke="#9A3412" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'star':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <path
            d="M40 8 L49 28 L71 30 L54 45 L59 67 L40 55 L21 67 L26 45 L9 30 L31 28 Z"
            fill="#FACC15"
            stroke="#EAB308"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <circle cx="33" cy="40" r="3" fill="#422006" />
          <circle cx="47" cy="40" r="3" fill="#422006" />
          <circle cx="34" cy="39" r="1" fill="#FFF" />
          <circle cx="48" cy="39" r="1" fill="#FFF" />
          <path d="M36 47 Q40 51 44 47" stroke="#854D0E" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          <ellipse cx="27" cy="45" rx="3.2" ry="2" fill="#FCA5A5" opacity="0.8" />
          <ellipse cx="53" cy="45" rx="3.2" ry="2" fill="#FCA5A5" opacity="0.8" />
        </svg>
      );
    case 'strawberry':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <path d="M40 24 C20 24 14 42 26 60 C33 70 47 70 54 60 C66 42 60 24 40 24Z" fill="#FB7185" stroke="#E11D48" strokeWidth="2" />
          <path d="M26 26 Q33 14 40 24 Q47 14 54 26 Q47 32 40 27 Q33 32 26 26Z" fill="#4ADE80" stroke="#16A34A" strokeWidth="1.8" />
          <circle cx="30" cy="40" r="2" fill="#FEF08A" />
          <circle cx="50" cy="40" r="2" fill="#FEF08A" />
          <circle cx="40" cy="36" r="2" fill="#FEF08A" />
          <circle cx="33" cy="56" r="2" fill="#FEF08A" />
          <circle cx="47" cy="56" r="2" fill="#FEF08A" />
          <circle cx="33" cy="46" r="2.6" fill="#1E293B" />
          <circle cx="47" cy="46" r="2.6" fill="#1E293B" />
          <path d="M37 51 Q40 54 43 51" stroke="#881337" strokeWidth="2" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'flower':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <circle cx="40" cy="22" r="12" fill="#F9A8D4" />
          <circle cx="56" cy="34" r="12" fill="#FBCFE8" />
          <circle cx="50" cy="54" r="12" fill="#F9A8D4" />
          <circle cx="30" cy="54" r="12" fill="#FBCFE8" />
          <circle cx="24" cy="34" r="12" fill="#F9A8D4" />
          <circle cx="40" cy="40" r="14" fill="#FDE047" stroke="#F59E0B" strokeWidth="2" />
          <circle cx="35" cy="38" r="2.4" fill="#451A03" />
          <circle cx="45" cy="38" r="2.4" fill="#451A03" />
          <path d="M36 44 Q40 48 44 44" stroke="#92400E" strokeWidth="2" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'duck':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <ellipse cx="42" cy="54" rx="22" ry="16" fill="#FDE047" stroke="#EAB308" strokeWidth="2" />
          <circle cx="32" cy="32" r="16" fill="#FEF08A" stroke="#EAB308" strokeWidth="2" />
          <ellipse cx="18" cy="35" rx="7" ry="4" fill="#FB923C" />
          <circle cx="28" cy="29" r="3" fill="#1E293B" />
          <circle cx="29" cy="28" r="1" fill="#FFF" />
          <path d="M40 50 Q50 45 55 55 Q46 61 40 55Z" fill="#FACC15" stroke="#EAB308" strokeWidth="1.5" />
          <ellipse cx="34" cy="35" rx="3" ry="1.8" fill="#FCA5A5" opacity="0.8" />
        </svg>
      );
    case 'fish':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <polygon points="56,40 72,24 72,56" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" strokeLinejoin="round" />
          <ellipse cx="36" cy="40" rx="24" ry="17" fill="#7DD3FC" stroke="#0284C7" strokeWidth="2" />
          <circle cx="24" cy="36" r="4" fill="#FFF" />
          <circle cx="23" cy="36" r="2.2" fill="#0F172A" />
          <path d="M16 44 Q21 48 26 44" stroke="#0369A1" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M36 29 Q42 40 36 51" stroke="#38BDF8" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M45 31 Q50 40 45 49" stroke="#38BDF8" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'carrot':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <path d="M40 24 C34 10 26 14 34 24 C34 8 46 8 46 24 C54 14 46 10 40 24Z" fill="#4ADE80" stroke="#16A34A" strokeWidth="2" />
          <path d="M24 28 Q40 20 56 28 L43 68 Q40 74 37 68 Z" fill="#FB923C" stroke="#EA580C" strokeWidth="2" strokeLinejoin="round" />
          <path d="M30 40 L40 40 M42 50 L49 50 M33 58 L41 58" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
          <circle cx="34" cy="35" r="2.4" fill="#1E293B" />
          <circle cx="46" cy="35" r="2.4" fill="#1E293B" />
          <path d="M37 42 Q40 45 43 42" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'butterfly':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <ellipse cx="25" cy="32" rx="15" ry="13" fill="#C4B5FD" stroke="#7C3AED" strokeWidth="2" />
          <ellipse cx="55" cy="32" rx="15" ry="13" fill="#C4B5FD" stroke="#7C3AED" strokeWidth="2" />
          <ellipse cx="27" cy="52" rx="11" ry="11" fill="#F9A8D4" stroke="#DB2777" strokeWidth="2" />
          <ellipse cx="53" cy="52" rx="11" ry="11" fill="#F9A8D4" stroke="#DB2777" strokeWidth="2" />
          <ellipse cx="40" cy="42" rx="6" ry="18" fill="#FDE047" stroke="#A16207" strokeWidth="2" />
          <circle cx="38" cy="30" r="1.6" fill="#1E293B" />
          <circle cx="42" cy="30" r="1.6" fill="#1E293B" />
          <path d="M37 24 Q32 14 28 16 M43 24 Q48 14 52 16" stroke="#78350F" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'cookie':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <circle cx="40" cy="40" r="28" fill="#FCD34D" stroke="#D97706" strokeWidth="2.5" />
          <circle cx="26" cy="28" r="4" fill="#78350F" />
          <circle cx="52" cy="26" r="3.5" fill="#78350F" />
          <circle cx="24" cy="52" r="3.5" fill="#78350F" />
          <circle cx="54" cy="54" r="4.2" fill="#78350F" />
          <circle cx="32" cy="40" r="2.8" fill="#1E293B" />
          <circle cx="48" cy="40" r="2.8" fill="#1E293B" />
          <path d="M36 47 Q40 51 44 47" stroke="#78350F" strokeWidth="2.3" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'balloon':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <path d="M40 56 Q36 66 42 74" stroke="#64748B" strokeWidth="2" fill="none" strokeLinecap="round" />
          <ellipse cx="40" cy="34" rx="20" ry="23" fill="#60A5FA" stroke="#2563EB" strokeWidth="2" />
          <ellipse cx="32" cy="24" rx="5" ry="9" fill="#BFDBFE" opacity="0.7" transform="rotate(-18 32 24)" />
          <polygon points="40,56 35,62 45,62" fill="#2563EB" />
          <circle cx="33" cy="35" r="2.6" fill="#1E293B" />
          <circle cx="47" cy="35" r="2.6" fill="#1E293B" />
          <path d="M36 42 Q40 46 44 42" stroke="#1E3A8A" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </svg>
      );
  }
}

export function SpatialCardArt() {
  return (
    <svg viewBox="0 0 400 300" className="w-full h-full object-cover" aria-hidden="true">
      <defs>
        <linearGradient id="sp-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFE4EF" />
          <stop offset="100%" stopColor="#FFF5F8" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#sp-sky)" />
      {/* Soft clouds */}
      <g fill="#FFFFFF" opacity="0.9">
        <circle cx="70" cy="60" r="24" />
        <circle cx="98" cy="56" r="30" />
        <circle cx="128" cy="62" r="22" />
        <circle cx="310" cy="68" r="22" />
        <circle cx="336" cy="62" r="28" />
        <circle cx="362" cy="70" r="20" />
      </g>
      {/* Rolling mint ground */}
      <ellipse cx="200" cy="295" rx="280" ry="90" fill="#BBF7D0" />
      {/* Cozy pastel tree */}
      <rect x="78" y="145" width="24" height="80" rx="10" fill="#B45309" />
      <circle cx="90" cy="128" r="44" fill="#4ADE80" />
      <circle cx="64" cy="142" r="28" fill="#86EFAC" />
      <circle cx="118" cy="140" r="30" fill="#4ADE80" />
      {/* Cozy wooden house */}
      <rect x="258" y="150" width="96" height="78" rx="14" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="3" />
      <polygon points="242,158 306,104 370,158" fill="#F472B6" stroke="#DB2777" strokeWidth="3" strokeLinejoin="round" />
      <rect x="292" y="182" width="28" height="46" rx="8" fill="#FDBA74" />
      <circle cx="314" cy="206" r="3" fill="#9A3412" />
      <circle cx="276" cy="176" r="10" fill="#BAE6FD" stroke="#38BDF8" strokeWidth="2.5" />
      {/* Cute wooden chair */}
      <rect x="155" y="182" width="64" height="14" rx="6" fill="#F59E0B" />
      <rect x="160" y="196" width="10" height="36" rx="4" fill="#D97706" />
      <rect x="204" y="196" width="10" height="36" rx="4" fill="#D97706" />
      <rect x="155" y="146" width="11" height="40" rx="5" fill="#D97706" />
      {/* Cat sitting ON the chair */}
      <g transform="translate(154,116)">
        <path d="M18 32 L16 14 L30 24 Z" fill="#FDBA74" />
        <path d="M52 32 L54 14 L40 24 Z" fill="#FDBA74" />
        <ellipse cx="35" cy="40" rx="20" ry="18" fill="#FED7AA" stroke="#F97316" strokeWidth="2" />
        <circle cx="28" cy="39" r="2.8" fill="#1E293B" />
        <circle cx="42" cy="39" r="2.8" fill="#1E293B" />
        <polygon points="35,43 32,46 38,46" fill="#EC4899" />
        <path d="M30 49 Q35 53 40 49" stroke="#9A3412" strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>
      {/* Cute ball under the chair */}
      <circle cx="187" cy="222" r="14" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.5" />
      <path d="M174 222 Q187 212 200 222" stroke="#FEF08A" strokeWidth="3.5" fill="none" />
      {/* Directional cue arrows (gentle pastel) */}
      <g fill="#EC4899" opacity="0.85">
        <circle cx="187" cy="100" r="11" fill="#FFFFFF" />
        <path d="M187 93 L193 102 L181 102 Z" />
        <circle cx="236" cy="222" r="11" fill="#FFFFFF" />
        <path d="M243 222 L233 216 L233 228 Z" />
      </g>
      {/* Little bunny beside the tree */}
      <g transform="translate(98,176)">
        <ellipse cx="16" cy="10" rx="5" ry="12" fill="#FFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <ellipse cx="28" cy="10" rx="5" ry="12" fill="#FFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <circle cx="22" cy="30" r="16" fill="#FFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <circle cx="17" cy="28" r="2.2" fill="#1E293B" />
        <circle cx="27" cy="28" r="2.2" fill="#1E293B" />
        <ellipse cx="22" cy="33" rx="2.5" ry="1.8" fill="#F472B6" />
      </g>
    </svg>
  );
}

export function ThinkingCardArt() {
  return (
    <svg viewBox="0 0 400 300" className="w-full h-full object-cover" aria-hidden="true">
      <defs>
        <linearGradient id="th-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FEF9C3" />
          <stop offset="100%" stopColor="#FFEDD5" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#th-bg)" />
      {/* Floating gentle stars */}
      <path d="M62 66 L67 78 L80 79 L70 87 L73 100 L62 93 L51 100 L54 87 L44 79 L57 78 Z" fill="#FACC15" />
      <path d="M334 52 L338 62 L349 63 L341 70 L343 81 L334 75 L325 81 L327 70 L319 63 L330 62 Z" fill="#FB7185" />
      {/* Chunky puzzle pieces */}
      <g transform="translate(86,98)">
        <rect x="0" y="0" width="96" height="96" rx="22" fill="#38BDF8" stroke="#0284C7" strokeWidth="4" />
        <circle cx="96" cy="48" r="18" fill="#38BDF8" stroke="#0284C7" strokeWidth="4" />
        <circle cx="48" cy="96" r="18" fill="#FEF9C3" />
        <rect x="2" y="2" width="92" height="92" rx="20" fill="#38BDF8" />
        <circle cx="96" cy="48" r="16" fill="#38BDF8" />
        <circle cx="34" cy="42" r="5" fill="#0F172A" />
        <circle cx="62" cy="42" r="5" fill="#0F172A" />
        <path d="M40 58 Q48 66 56 58" stroke="#0369A1" strokeWidth="4" fill="none" strokeLinecap="round" />
      </g>
      <g transform="translate(208,118) rotate(6)">
        <rect x="0" y="0" width="96" height="96" rx="22" fill="#F472B6" stroke="#DB2777" strokeWidth="4" />
        <circle cx="48" cy="0" r="18" fill="#F472B6" stroke="#DB2777" strokeWidth="4" />
        <rect x="2" y="2" width="92" height="92" rx="20" fill="#F472B6" />
        <circle cx="48" cy="0" r="16" fill="#F472B6" />
        <path d="M48 26 L56 44 L75 46 L60 58 L65 76 L48 66 L31 76 L36 58 L21 46 L40 44 Z" fill="#FDE047" />
      </g>
      {/* Cute pattern beads row at bottom */}
      <g transform="translate(94,232)">
        <circle cx="18" cy="20" r="18" fill="#F43F5E" />
        <rect x="58" y="2" width="36" height="36" rx="10" fill="#4ADE80" />
        <polygon points="134,2 154,38 114,38" fill="#FACC15" stroke="#EAB308" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="192" cy="20" r="18" fill="#A78BFA" />
      </g>
    </svg>
  );
}

export function AnimalsCardArt() {
  return (
    <svg viewBox="0 0 400 300" className="w-full h-full object-cover" aria-hidden="true">
      <defs>
        <linearGradient id="an-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#CCFBF1" />
          <stop offset="100%" stopColor="#ECFDF5" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#an-sky)" />
      <circle cx="328" cy="60" r="32" fill="#FDE047" />
      <g fill="#FFFFFF" opacity="0.9">
        <circle cx="72" cy="66" r="24" />
        <circle cx="102" cy="60" r="28" />
        <circle cx="132" cy="68" r="20" />
      </g>
      <ellipse cx="200" cy="290" rx="280" ry="105" fill="#86EFAC" />
      <ellipse cx="100" cy="272" rx="160" ry="70" fill="#6EE7B7" />
      {/* Little pond */}
      <ellipse cx="290" cy="242" rx="68" ry="26" fill="#7DD3FC" stroke="#38BDF8" strokeWidth="3" />
      {/* Smiling duck in pond */}
      <g transform="translate(260,185)">
        <ellipse cx="32" cy="40" rx="20" ry="13" fill="#FDE047" stroke="#EAB308" strokeWidth="2" />
        <circle cx="24" cy="22" r="13" fill="#FEF08A" stroke="#EAB308" strokeWidth="2" />
        <ellipse cx="12" cy="24" rx="6" ry="3.5" fill="#FB923C" />
        <circle cx="20" cy="20" r="2.2" fill="#1E293B" />
      </g>
      {/* Cute happy lion/puppy friend */}
      <g transform="translate(135,105)">
        <circle cx="62" cy="62" r="46" fill="#F59E0B" />
        <circle cx="62" cy="64" r="34" fill="#FDE68A" />
        <circle cx="34" cy="36" r="11" fill="#FDE68A" stroke="#D97706" strokeWidth="3" />
        <circle cx="90" cy="36" r="11" fill="#FDE68A" stroke="#D97706" strokeWidth="3" />
        <circle cx="50" cy="58" r="4" fill="#1E293B" />
        <circle cx="74" cy="58" r="4" fill="#1E293B" />
        <ellipse cx="62" cy="68" rx="6" ry="4" fill="#92400E" />
        <path d="M54 75 Q62 82 70 75" stroke="#92400E" strokeWidth="3" fill="none" strokeLinecap="round" />
        <ellipse cx="42" cy="68" rx="5" ry="3" fill="#FDA4AF" />
        <ellipse cx="82" cy="68" rx="5" ry="3" fill="#FDA4AF" />
      </g>
      {/* Cute bunny peeking left */}
      <g transform="translate(52,150)">
        <ellipse cx="22" cy="18" rx="7" ry="18" fill="#FFF" stroke="#CBD5E1" strokeWidth="2" transform="rotate(-10 22 18)" />
        <ellipse cx="44" cy="18" rx="7" ry="18" fill="#FFF" stroke="#CBD5E1" strokeWidth="2" transform="rotate(10 44 18)" />
        <circle cx="33" cy="48" r="24" fill="#FFF" stroke="#CBD5E1" strokeWidth="2" />
        <circle cx="25" cy="45" r="3" fill="#1E293B" />
        <circle cx="41" cy="45" r="3" fill="#1E293B" />
        <ellipse cx="33" cy="52" rx="4" ry="2.8" fill="#F472B6" />
      </g>
    </svg>
  );
}

export function ShapesCardArt() {
  return (
    <svg viewBox="0 0 400 300" className="w-full h-full object-cover" aria-hidden="true">
      <defs>
        <linearGradient id="sh-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#DBEAFE" />
          <stop offset="100%" stopColor="#EEF2FF" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#sh-bg)" />
      {/* Soft shelf */}
      <rect x="34" y="232" width="332" height="18" rx="9" fill="#CBD5E1" opacity="0.6" />
      {/* Cute Circle */}
      <g transform="translate(56,118)">
        <circle cx="52" cy="58" r="46" fill="#F43F5E" stroke="#E11D48" strokeWidth="4" />
        <ellipse cx="36" cy="36" rx="9" ry="14" fill="#FDA4AF" opacity="0.55" transform="rotate(-24 36 36)" />
        <circle cx="39" cy="56" r="4" fill="#1E293B" />
        <circle cx="65" cy="56" r="4" fill="#1E293B" />
        <path d="M44 68 Q52 75 60 68" stroke="#881337" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      </g>
      {/* Cute Square */}
      <g transform="translate(158,128)">
        <rect x="0" y="0" width="90" height="90" rx="18" fill="#38BDF8" stroke="#0284C7" strokeWidth="4" />
        <circle cx="30" cy="42" r="4" fill="#0F172A" />
        <circle cx="60" cy="42" r="4" fill="#0F172A" />
        <path d="M36 56 Q45 64 54 56" stroke="#0369A1" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      </g>
      {/* Cute Triangle */}
      <g transform="translate(254,116)">
        <polygon points="52,8 100,100 4,100" fill="#FACC15" stroke="#EAB308" strokeWidth="5" strokeLinejoin="round" />
        <circle cx="40" cy="64" r="3.8" fill="#422006" />
        <circle cx="64" cy="64" r="3.8" fill="#422006" />
        <path d="M44 76 Q52 83 60 76" stroke="#854D0E" strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>
      {/* Floating Star & Heart */}
      <path d="M120 40 L127 56 L144 58 L131 69 L135 86 L120 77 L105 86 L109 69 L96 58 L113 56 Z" fill="#A78BFA" stroke="#7C3AED" strokeWidth="3" strokeLinejoin="round" />
      <path d="M250 78 C236 66 232 48 244 42 C252 38 260 44 264 50 C268 44 276 38 284 42 C296 48 292 66 278 78 L264 90 Z" fill="#F472B6" stroke="#DB2777" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  );
}

export function HabitsCardArt() {
  return (
    <svg viewBox="0 0 400 300" className="w-full h-full object-cover" aria-hidden="true">
      <defs>
        <linearGradient id="hb-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFE4E6" />
          <stop offset="100%" stopColor="#FFF7ED" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#hb-bg)" />
      {/* Sun & Sparkles */}
      <circle cx="72" cy="68" r="28" fill="#FDE047" />
      <circle cx="332" cy="70" r="14" fill="#FFFFFF" opacity="0.85" />
      <circle cx="300" cy="96" r="9" fill="#FFFFFF" opacity="0.85" />
      {/* Big cheerful heart bubble center */}
      <g transform="translate(116,58)">
        <circle cx="84" cy="92" r="82" fill="#FFFFFF" stroke="#FECDD3" strokeWidth="6" />
        {/* Cute toothpaste toothbrush */}
        <g transform="rotate(-22 84 92)">
          <rect x="36" y="84" width="102" height="18" rx="9" fill="#38BDF8" />
          <rect x="110" y="66" width="28" height="20" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
          <path d="M112 66 Q124 52 138 66 Z" fill="#F472B6" />
        </g>
        {/* Smiling soap bubbles */}
        <circle cx="64" cy="62" r="16" fill="#E0F2FE" stroke="#7DD3FC" strokeWidth="3" />
        <circle cx="114" cy="126" r="20" fill="#DCFCE7" stroke="#6EE7B7" strokeWidth="3" />
        <circle cx="64" cy="134" r="12" fill="#FEF9C3" stroke="#FDE047" strokeWidth="3" />
      </g>
      {/* Cute glowing star badges */}
      <path d="M68 188 L74 202 L89 203 L77 213 L81 227 L68 219 L55 227 L59 213 L47 203 L62 202 Z" fill="#FACC15" />
      <path d="M332 182 L338 196 L353 197 L341 207 L345 221 L332 213 L319 221 L323 207 L311 197 L326 196 Z" fill="#34D399" />
    </svg>
  );
}

export function StickerSvg({ kind, className = 'w-20 h-20' }: { kind: StickerItem['kind']; className?: string }) {
  switch (kind) {
    case 'bear':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <circle cx="22" cy="22" r="11" fill="#D97706" />
          <circle cx="22" cy="22" r="6" fill="#FDE68A" />
          <circle cx="58" cy="22" r="11" fill="#D97706" />
          <circle cx="58" cy="22" r="6" fill="#FDE68A" />
          <circle cx="40" cy="44" r="26" fill="#F59E0B" />
          <ellipse cx="40" cy="52" rx="12" ry="9" fill="#FEF3C7" />
          <ellipse cx="40" cy="48" rx="4.5" ry="3.2" fill="#451A03" />
          <circle cx="30" cy="40" r="3.4" fill="#1E293B" />
          <circle cx="50" cy="40" r="3.4" fill="#1E293B" />
          <ellipse cx="22" cy="48" rx="4.5" ry="2.8" fill="#FDA4AF" />
          <ellipse cx="58" cy="48" rx="4.5" ry="2.8" fill="#FDA4AF" />
          <path d="M35 55 Q40 59 45 55" stroke="#78350F" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'bunny':
      return <CountingItemSvg kind="bunny" className={className} />;
    case 'cat':
      return <CountingItemSvg kind="cat" className={className} />;
    case 'star':
      return <CountingItemSvg kind="star" className={className} />;
    case 'panda':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <circle cx="21" cy="22" r="10" fill="#1E293B" />
          <circle cx="59" cy="22" r="10" fill="#1E293B" />
          <circle cx="40" cy="44" r="26" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <ellipse cx="29" cy="42" rx="8" ry="10" fill="#1E293B" transform="rotate(-12 29 42)" />
          <ellipse cx="51" cy="42" rx="8" ry="10" fill="#1E293B" transform="rotate(12 51 42)" />
          <circle cx="30" cy="41" r="2.8" fill="#FFF" />
          <circle cx="50" cy="41" r="2.8" fill="#FFF" />
          <ellipse cx="40" cy="51" rx="4.5" ry="3" fill="#1E293B" />
          <path d="M35 57 Q40 61 45 57" stroke="#334155" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <ellipse cx="21" cy="52" rx="4" ry="2.5" fill="#FBCFE8" />
          <ellipse cx="59" cy="52" rx="4" ry="2.5" fill="#FBCFE8" />
        </svg>
      );
    case 'dino':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <circle cx="30" cy="18" r="5" fill="#FB923C" />
          <circle cx="40" cy="14" r="5.5" fill="#FB923C" />
          <circle cx="50" cy="18" r="5" fill="#FB923C" />
          <ellipse cx="40" cy="45" rx="25" ry="23" fill="#34D399" stroke="#059669" strokeWidth="2" />
          <ellipse cx="40" cy="56" rx="14" ry="9" fill="#D1FAE5" />
          <circle cx="30" cy="40" r="3.5" fill="#0F172A" />
          <circle cx="50" cy="40" r="3.5" fill="#0F172A" />
          <circle cx="31" cy="39" r="1.2" fill="#FFF" />
          <circle cx="51" cy="39" r="1.2" fill="#FFF" />
          <path d="M33 50 Q40 56 47 50" stroke="#065F46" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <ellipse cx="22" cy="47" rx="4" ry="2.5" fill="#FDBA74" />
          <ellipse cx="58" cy="47" rx="4" ry="2.5" fill="#FDBA74" />
        </svg>
      );
    case 'penguin':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <ellipse cx="40" cy="46" rx="23" ry="26" fill="#334155" />
          <ellipse cx="40" cy="50" rx="16" ry="20" fill="#FFFFFF" />
          <circle cx="32" cy="37" r="3.2" fill="#0F172A" />
          <circle cx="48" cy="37" r="3.2" fill="#0F172A" />
          <polygon points="40,42 33,48 47,48" fill="#FB923C" />
          <ellipse cx="26" cy="44" rx="4" ry="2.5" fill="#FDA4AF" />
          <ellipse cx="54" cy="44" rx="4" ry="2.5" fill="#FDA4AF" />
          <ellipse cx="30" cy="70" rx="8" ry="4" fill="#FB923C" />
          <ellipse cx="50" cy="70" rx="8" ry="4" fill="#FB923C" />
        </svg>
      );
    case 'rainbow':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <path d="M10 56 A30 30 0 0 1 70 56" fill="none" stroke="#F43F5E" strokeWidth="6" strokeLinecap="round" />
          <path d="M17 56 A23 23 0 0 1 63 56" fill="none" stroke="#FBBF24" strokeWidth="6" strokeLinecap="round" />
          <path d="M24 56 A16 16 0 0 1 56 56" fill="none" stroke="#34D399" strokeWidth="6" strokeLinecap="round" />
          <path d="M31 56 A9 9 0 0 1 49 56" fill="none" stroke="#38BDF8" strokeWidth="6" strokeLinecap="round" />
          <circle cx="14" cy="58" r="9" fill="#FFF" />
          <circle cx="23" cy="60" r="7" fill="#FFF" />
          <circle cx="66" cy="58" r="9" fill="#FFF" />
          <circle cx="57" cy="60" r="7" fill="#FFF" />
        </svg>
      );
    case 'unicorn':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <polygon points="40,6 34,26 46,26" fill="#FACC15" stroke="#EAB308" strokeWidth="2" />
          <path d="M24 26 Q14 34 22 46" fill="#F472B6" />
          <path d="M56 26 Q66 34 58 46" fill="#A78BFA" />
          <circle cx="40" cy="46" r="22" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
          <circle cx="32" cy="43" r="3" fill="#1E293B" />
          <circle cx="48" cy="43" r="3" fill="#1E293B" />
          <ellipse cx="40" cy="54" rx="10" ry="7" fill="#FCE7F3" />
          <path d="M35 55 Q40 58 45 55" stroke="#DB2777" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'rocket':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <path d="M32 60 Q40 76 48 60 Z" fill="#FB923C" />
          <polygon points="24,44 12,62 28,58" fill="#F43F5E" />
          <polygon points="56,44 68,62 52,58" fill="#F43F5E" />
          <path d="M40 10 C56 22 58 42 54 60 L26 60 C22 42 24 22 40 10Z" fill="#60A5FA" stroke="#2563EB" strokeWidth="2.5" />
          <circle cx="40" cy="36" r="9" fill="#FEF08A" stroke="#2563EB" strokeWidth="2.5" />
        </svg>
      );
  }
}
