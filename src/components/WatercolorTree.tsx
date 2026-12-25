import { useState } from 'react';
import { CHRISTMAS_ASSETS } from '../data/christmasContent';

interface WatercolorTreeProps {
  lightsOn: boolean;
  onToggleLights: () => void;
}

interface TreeLight {
  x: number;
  y: number;
  size: number;
  color: string;
  glow: string;
  duration: string;
  delay: string;
  altAnim?: boolean;
}

// Calibrated precisely to cropped transparent tree (629x802)
const TREE_LIGHTS: TreeLight[] = [
  // Top tier
  { x: 49, y: 14, size: 7, color: '#FFF6D6', glow: 'rgba(247, 206, 112, 0.92)', duration: '2.8s', delay: '-0.4s' },
  { x: 43, y: 22, size: 6.5, color: '#FFD980', glow: 'rgba(235, 179, 76, 0.86)', duration: '3.6s', delay: '-1.5s', altAnim: true },
  { x: 56, y: 21, size: 7, color: '#FFF4CE', glow: 'rgba(247, 206, 112, 0.92)', duration: '2.5s', delay: '-0.9s' },
  { x: 49, y: 28, size: 6, color: '#FCE2D6', glow: 'rgba(235, 165, 145, 0.82)', duration: '4.1s', delay: '-2.2s' },
  // Second tier
  { x: 36, y: 34, size: 6.5, color: '#FFD980', glow: 'rgba(235, 179, 76, 0.86)', duration: '3.2s', delay: '-1.1s' },
  { x: 46, y: 38, size: 7.5, color: '#FFF7DA', glow: 'rgba(247, 212, 128, 0.95)', duration: '2.7s', delay: '-2.8s', altAnim: true },
  { x: 60, y: 32, size: 6.5, color: '#FFD575', glow: 'rgba(232, 172, 65, 0.88)', duration: '3.8s', delay: '-0.6s' },
  { x: 67, y: 39, size: 7, color: '#FFF2C7', glow: 'rgba(247, 206, 112, 0.9)', duration: '3.1s', delay: '-1.9s' },
  { x: 29, y: 42, size: 6.5, color: '#FCE0D8', glow: 'rgba(218, 120, 124, 0.72)', duration: '4.3s', delay: '-0.3s' },
  // Third tier
  { x: 25, y: 50, size: 7, color: '#FFF5D1', glow: 'rgba(247, 206, 112, 0.92)', duration: '2.8s', delay: '-1.7s', altAnim: true },
  { x: 36, y: 53, size: 6.5, color: '#FFD470', glow: 'rgba(235, 179, 76, 0.86)', duration: '3.5s', delay: '-2.6s' },
  { x: 49, y: 49, size: 8, color: '#FFF8DE', glow: 'rgba(255, 218, 122, 0.98)', duration: '2.4s', delay: '-0.5s' },
  { x: 62, y: 48, size: 6.5, color: '#FFD980', glow: 'rgba(235, 179, 76, 0.86)', duration: '3.9s', delay: '-1.4s', altAnim: true },
  { x: 72, y: 54, size: 7, color: '#FFF3CC', glow: 'rgba(247, 206, 112, 0.92)', duration: '3.0s', delay: '-2.1s' },
  { x: 20, y: 61, size: 6.5, color: '#FFD87C', glow: 'rgba(235, 179, 76, 0.86)', duration: '3.4s', delay: '-0.8s' },
  { x: 32, y: 63, size: 7.5, color: '#FFF6D6', glow: 'rgba(247, 206, 112, 0.94)', duration: '2.6s', delay: '-3.1s', altAnim: true },
  { x: 46, y: 61, size: 6.5, color: '#F9D1CE', glow: 'rgba(205, 92, 102, 0.8)', duration: '4.0s', delay: '-1.3s' },
  { x: 59, y: 64, size: 7.5, color: '#FFF8DD', glow: 'rgba(255, 218, 122, 0.96)', duration: '2.9s', delay: '-2.4s' },
  { x: 77, y: 62, size: 6.5, color: '#FFD470', glow: 'rgba(235, 179, 76, 0.86)', duration: '3.7s', delay: '-0.2s' },
  // Lower sweeping tier
  { x: 14, y: 73, size: 7, color: '#FFF5D1', glow: 'rgba(247, 206, 112, 0.92)', duration: '3.1s', delay: '-1.6s' },
  { x: 26, y: 76, size: 6.5, color: '#FFD980', glow: 'rgba(235, 179, 76, 0.88)', duration: '2.8s', delay: '-2.9s', altAnim: true },
  { x: 39, y: 73, size: 7.5, color: '#FFF7DA', glow: 'rgba(247, 212, 128, 0.94)', duration: '3.3s', delay: '-0.7s' },
  { x: 52, y: 77, size: 6.5, color: '#FBE0DA', glow: 'rgba(220, 130, 128, 0.78)', duration: '4.2s', delay: '-2.0s' },
  { x: 65, y: 75, size: 7, color: '#FFD87C', glow: 'rgba(235, 179, 76, 0.88)', duration: '2.6s', delay: '-1.2s' },
  { x: 78, y: 73, size: 7.5, color: '#FFF6D6', glow: 'rgba(247, 206, 112, 0.94)', duration: '3.5s', delay: '-2.7s', altAnim: true },
  { x: 87, y: 76, size: 6.5, color: '#FFD575', glow: 'rgba(232, 172, 65, 0.86)', duration: '3.0s', delay: '-0.9s' },
  { x: 10, y: 81, size: 6, color: '#FFF2C7', glow: 'rgba(247, 206, 112, 0.84)', duration: '3.9s', delay: '-1.8s' },
  { x: 33, y: 84, size: 6.5, color: '#FFD980', glow: 'rgba(235, 179, 76, 0.88)', duration: '2.9s', delay: '-0.3s' },
  { x: 70, y: 83, size: 6.5, color: '#FFF5D1', glow: 'rgba(247, 206, 112, 0.88)', duration: '3.2s', delay: '-2.5s' },
];

export function WatercolorTree({ lightsOn, onToggleLights }: WatercolorTreeProps) {
  const [pulseWave, setPulseWave] = useState(0);

  const handleTreeClick = () => {
    setPulseWave((w) => w + 1);
    onToggleLights();
  };

  return (
    <div className="relative flex flex-col items-center justify-end w-full mx-auto select-none">
      {/* Soft luminous watercolor halo behind the evergreen */}
      <div
        className={`watercolor-halo pointer-events-none absolute -inset-x-16 -top-12 bottom-6 rounded-full transition-opacity duration-700 ${
          lightsOn ? 'opacity-95' : 'opacity-35'
        }`}
      />

      {/* Starlight shimmer perched above the crimson bow */}
      <div
        className={`pointer-events-none absolute -top-5 left-[49.5%] -translate-x-1/2 z-20 transition-opacity duration-700 ${
          lightsOn ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="animate-star-pulse drop-shadow-[0_0_12px_rgba(231,185,93,0.9)]"
        >
          <path
            d="M18 1L20.8 14.2L34 17L20.8 19.8L18 33L15.2 19.8L2 17L15.2 14.2L18 1Z"
            fill="#E7B95D"
            opacity="0.92"
          />
          <circle cx="18" cy="17" r="3" fill="#FFF8DE" />
        </svg>
      </div>

      {/* Main animated watercolor tree container with genuine transparent PNG */}
      <button
        type="button"
        onClick={handleTreeClick}
        aria-label={lightsOn ? 'Suavizar as luzes da árvore' : 'Acender as luzes da árvore'}
        title={lightsOn ? 'Clique para suavizar as luzinhas' : 'Clique para acender as luzinhas'}
        className="group relative w-[310px] sm:w-[390px] md:w-[445px] lg:w-[470px] aspect-[629/802] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#89212B]/35 focus-visible:ring-offset-4 focus-visible:ring-offset-[#F7F2E8] rounded-full animate-tree-breathe z-10"
      >
        <img
          src={CHRISTMAS_ASSETS.tree}
          alt="Árvore de Natal em aquarela com laços bordô e marfim"
          referrerPolicy="no-referrer"
          className={`h-full w-full object-contain transition-all duration-700 ${
            lightsOn ? 'brightness-[1.03] saturate-[1.05]' : 'brightness-[0.95] saturate-[0.9]'
          }`}
        />

        {/* Delicate string-light garlands draped across the pine tiers */}
        <svg
          viewBox="0 0 100 128"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-700 ${
            lightsOn ? 'opacity-65' : 'opacity-25'
          }`}
          aria-hidden="true"
        >
          <path
            d="M36 33C44 41 55 41 64 31"
            stroke="#C2A064"
            strokeWidth="0.45"
            strokeLinecap="round"
            opacity="0.72"
          />
          <path
            d="M26 54C41 66 59 66 74 52"
            stroke="#C2A064"
            strokeWidth="0.45"
            strokeLinecap="round"
            opacity="0.68"
          />
          <path
            d="M18 76C37 91 64 91 81 74"
            stroke="#C2A064"
            strokeWidth="0.45"
            strokeLinecap="round"
            opacity="0.65"
          />
          <path
            d="M10 98C35 113 66 111 86 94"
            stroke="#C2A064"
            strokeWidth="0.45"
            strokeLinecap="round"
            opacity="0.6"
          />
        </svg>

        {/* Animated twinkling incandescent fairy lights */}
        <div
          key={pulseWave}
          className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
            lightsOn ? 'opacity-100' : 'opacity-0'
          }`}
          aria-hidden="true"
        >
          {TREE_LIGHTS.map((light, i) => (
            <span
              key={i}
              className="fairy-bulb absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{
                left: `${light.x}%`,
                top: `${light.y}%`,
                width: `${light.size}px`,
                height: `${light.size}px`,
                backgroundColor: light.color,
                boxShadow: `0 0 ${light.size * 1.9}px ${light.size * 0.65}px ${light.glow}, 0 0 ${light.size * 3.8}px ${light.size * 1.15}px rgba(247, 206, 112, 0.36)`,
                animation: `${light.altAnim ? 'fairy-twinkle-warm' : 'fairy-twinkle'} ${light.duration} ease-in-out ${light.delay} infinite`,
              }}
            />
          ))}
        </div>
      </button>

      {/* Soft watercolor ground wash under the tree & gifts */}
      <div
        className="watercolor-ground pointer-events-none absolute -bottom-10 inset-x-[-60px] h-28 rounded-full z-0"
        aria-hidden="true"
      />
    </div>
  );
}
