import React, { useMemo } from 'react';
import { Avatar } from 'antd';

interface PortraitSpec {
  bg: string;
  shirt: string;
  skin: string;
  hair: string;
  hairStyle: 'parted' | 'bob' | 'curly' | 'short' | 'bun' | 'waves';
  glasses?: boolean;
}

const PORTRAIT_PRESETS: PortraitSpec[] = [
  {
    bg: '#EEF5FC',
    shirt: '#1668B2',
    skin: '#F2C6A0',
    hair: '#1F2937',
    hairStyle: 'parted',
    glasses: true,
  },
  {
    bg: '#E0F2FE',
    shirt: '#0F172A',
    skin: '#D99B72',
    hair: '#111827',
    hairStyle: 'bob',
  },
  {
    bg: '#ECFDF5',
    shirt: '#059669',
    skin: '#F5D0B5',
    hair: '#4B2E2B',
    hairStyle: 'short',
  },
  {
    bg: '#EDE9FE',
    shirt: '#4F46E5',
    skin: '#C6865C',
    hair: '#18181B',
    hairStyle: 'waves',
    glasses: true,
  },
  {
    bg: '#F1F5F9',
    shirt: '#10518C',
    skin: '#EAC096',
    hair: '#27272A',
    hairStyle: 'curly',
  },
  {
    bg: '#FEF3C7',
    shirt: '#1E293B',
    skin: '#E0AC82',
    hair: '#3F271E',
    hairStyle: 'bun',
  },
  {
    bg: '#E0E7FF',
    shirt: '#1D4ED8',
    skin: '#F3C9A8',
    hair: '#1E1B4B',
    hairStyle: 'short',
    glasses: true,
  },
  {
    bg: '#CCFBF1',
    shirt: '#0F766E',
    skin: '#B97A57',
    hair: '#18181B',
    hairStyle: 'parted',
  },
];

function hashString(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function renderHairBack(spec: PortraitSpec): string {
  if (spec.hairStyle === 'bob') {
    return `<path d="M27 48 C27 28, 73 28, 73 48 L75 68 C67 72, 33 72, 25 68 Z" fill="${spec.hair}"/>`;
  }
  if (spec.hairStyle === 'waves') {
    return `<path d="M26 48 C25 26, 75 26, 74 48 L77 74 C66 78, 34 78, 23 74 Z" fill="${spec.hair}"/>`;
  }
  if (spec.hairStyle === 'bun') {
    return `<circle cx="50" cy="21" r="10" fill="${spec.hair}"/>
            <path d="M30 46 C30 28, 70 28, 70 46 Z" fill="${spec.hair}"/>`;
  }
  return '';
}

function renderHairFront(spec: PortraitSpec): string {
  switch (spec.hairStyle) {
    case 'parted':
      return `<path d="M30 44 C30 25, 70 25, 70 44 C66 36, 56 33, 46 37 C38 40, 34 42, 30 44 Z" fill="${spec.hair}"/>`;
    case 'bob':
      return `<path d="M30 44 C31 28, 69 28, 70 44 C64 35, 42 34, 30 44 Z" fill="${spec.hair}"/>`;
    case 'waves':
      return `<path d="M30 45 C31 27, 69 27, 70 45 C62 36, 48 33, 30 45 Z" fill="${spec.hair}"/>`;
    case 'curly':
      return `<circle cx="36" cy="34" r="9" fill="${spec.hair}"/>
              <circle cx="50" cy="30" r="10.5" fill="${spec.hair}"/>
              <circle cx="64" cy="34" r="9" fill="${spec.hair}"/>
              <circle cx="32" cy="42" r="6" fill="${spec.hair}"/>
              <circle cx="68" cy="42" r="6" fill="${spec.hair}"/>`;
    case 'bun':
      return `<path d="M31 44 C32 29, 68 29, 69 44 C62 37, 38 37, 31 44 Z" fill="${spec.hair}"/>`;
    case 'short':
    default:
      return `<path d="M31 45 C31 27, 69 27, 69 45 C63 35, 37 35, 31 45 Z" fill="${spec.hair}"/>`;
  }
}

/**
 * Generates a clean illustrated character portrait SVG data URL
 * deterministic for any user's name/seed (or preset index).
 */
export function generateAvatarDataUrl(
  seed: string,
  _label?: string,
  presetIndex?: number
): string {
  const normalized = (seed || 'art-media').trim().toLowerCase();
  const hash = hashString(normalized);
  const idx =
    presetIndex !== undefined
      ? Math.abs(presetIndex) % PORTRAIT_PRESETS.length
      : hash % PORTRAIT_PRESETS.length;
  const spec = PORTRAIT_PRESETS[idx];

  const glassesSvg = spec.glasses
    ? `<g stroke="#1E293B" stroke-width="2" fill="none">
         <rect x="36" y="45.5" width="11" height="8" rx="3"/>
         <rect x="53" y="45.5" width="11" height="8" rx="3"/>
         <line x1="47" y1="49" x2="53" y2="49"/>
       </g>`
    : '';

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <rect width="100" height="100" fill="${spec.bg}"/>
    ${renderHairBack(spec)}
    <!-- Shoulders & Shirt -->
    <path d="M18 100 C20 77, 34 71, 50 71 C66 71, 80 77, 82 100 Z" fill="${spec.shirt}"/>
    <path d="M43 71 L50 79 L57 71" fill="#FFFFFF" fill-opacity="0.25"/>
    <!-- Neck -->
    <rect x="44" y="61" width="12" height="14" rx="5" fill="${spec.skin}"/>
    <!-- Ears -->
    <circle cx="31" cy="50" r="4.2" fill="${spec.skin}"/>
    <circle cx="69" cy="50" r="4.2" fill="${spec.skin}"/>
    <!-- Face -->
    <rect x="32" y="31" width="36" height="36" rx="18" fill="${spec.skin}"/>
    ${renderHairFront(spec)}
    <!-- Eyes & Smile -->
    <circle cx="42" cy="49.5" r="2.1" fill="#1F2937"/>
    <circle cx="58" cy="49.5" r="2.1" fill="#1F2937"/>
    ${glassesSvg}
    <path d="M45 57.5 Q50 61.5 55 57.5" stroke="#7C4D3A" stroke-width="2" stroke-linecap="round" fill="none"/>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

interface UserAvatarProps {
  seed: string;
  label?: string;
  src?: string;
  size?: number;
  style?: React.CSSProperties;
}

export const UserAvatar: React.FC<UserAvatarProps> = ({
  seed,
  label,
  src,
  size = 36,
  style,
}) => {
  const defaultAvatar = useMemo(
    () => generateAvatarDataUrl(seed, label),
    [seed, label]
  );

  return (
    <Avatar
      size={size}
      src={src || defaultAvatar}
      alt={label || seed}
      style={{
        flexShrink: 0,
        border: '1px solid rgba(10, 10, 10, 0.08)',
        ...style,
      }}
    />
  );
};

export default UserAvatar;
