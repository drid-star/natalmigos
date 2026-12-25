import { CHRISTMAS_ASSETS } from '../data/christmasContent';

interface FloatingDecorationsProps {
  snowEnabled: boolean;
  lightsOn: boolean;
}

const SNOWFLAKES = [
  { left: '4%', size: 12, duration: '19s', delay: '-2s', drift: '32px', opacity: 0.55, kind: 'star' },
  { left: '11%', size: 6, duration: '15s', delay: '-9s', drift: '-22px', opacity: 0.65, kind: 'dot' },
  { left: '18%', size: 10, duration: '23s', delay: '-14s', drift: '28px', opacity: 0.45, kind: 'petal' },
  { left: '24%', size: 14, duration: '21s', delay: '-5s', drift: '-18px', opacity: 0.5, kind: 'star' },
  { left: '31%', size: 5, duration: '17s', delay: '-11s', drift: '20px', opacity: 0.6, kind: 'dot' },
  { left: '38%', size: 11, duration: '24s', delay: '-1s', drift: '-30px', opacity: 0.42, kind: 'spark' },
  { left: '45%', size: 7, duration: '18s', delay: '-7s', drift: '16px', opacity: 0.52, kind: 'dot' },
  { left: '53%', size: 13, duration: '22s', delay: '-16s', drift: '-24px', opacity: 0.48, kind: 'star' },
  { left: '61%', size: 8, duration: '16s', delay: '-3s', drift: '26px', opacity: 0.58, kind: 'petal' },
  { left: '69%', size: 6, duration: '20s', delay: '-12s', drift: '-20px', opacity: 0.62, kind: 'dot' },
  { left: '76%', size: 14, duration: '25s', delay: '-6s', drift: '30px', opacity: 0.46, kind: 'star' },
  { left: '83%', size: 9, duration: '17s', delay: '-10s', drift: '-26px', opacity: 0.5, kind: 'spark' },
  { left: '89%', size: 7, duration: '19s', delay: '-4s', drift: '18px', opacity: 0.6, kind: 'dot' },
  { left: '95%', size: 12, duration: '22s', delay: '-13s', drift: '-28px', opacity: 0.48, kind: 'star' },
];

const GOLDEN_MOTES = [
  { left: '15%', top: '26%', size: 6, x: '10px', y: '-14px', dur: '7.5s', delay: '0s' },
  { left: '28%', top: '58%', size: 5, x: '-12px', y: '-18px', dur: '9s', delay: '-2s' },
  { left: '74%', top: '28%', size: 7, x: '-10px', y: '-12px', dur: '8.2s', delay: '-3.5s' },
  { left: '84%', top: '62%', size: 5, x: '14px', y: '-16px', dur: '7.8s', delay: '-1s' },
  { left: '52%', top: '14%', size: 6, x: '8px', y: '-10px', dur: '6.8s', delay: '-4s' },
  { left: '8%', top: '76%', size: 5, x: '10px', y: '-12px', dur: '8.6s', delay: '-2.5s' },
  { left: '91%', top: '80%', size: 6, x: '-10px', y: '-14px', dur: '9.4s', delay: '-5s' },
];

function PineCornerSprig({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M-12 -8C34 24 88 52 162 72"
        stroke="#4D6651"
        strokeWidth="3.2"
        strokeLinecap="round"
        opacity="0.72"
      />
      <path
        d="M22 14C46 56 64 98 92 142"
        stroke="#576F5B"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.58"
      />
      {[
        { d: 'M14 6C28 24 38 30 56 38', c: '#3B5842', w: 5.5, o: 0.35 },
        { d: 'M36 18C56 12 72 10 92 8', c: '#4F6F56', w: 5, o: 0.32 },
        { d: 'M54 32C78 24 98 24 118 20', c: '#2D4A36', w: 4.5, o: 0.34 },
        { d: 'M78 44C102 36 124 38 144 36', c: '#4F6F56', w: 4.5, o: 0.3 },
        { d: 'M102 52C122 66 138 78 158 92', c: '#3A5741', w: 4, o: 0.28 },
        { d: 'M62 42C68 64 78 82 96 102', c: '#4E6E54', w: 4.5, o: 0.3 },
        { d: 'M32 38C28 60 28 80 34 104', c: '#3B5842', w: 5, o: 0.32 },
        { d: 'M46 68C64 82 82 96 106 108', c: '#2D4A36', w: 4, o: 0.28 },
        { d: 'M58 92C50 112 52 128 58 148', c: '#4F6F56', w: 4.2, o: 0.28 },
      ].map((b, i) => (
        <path
          key={i}
          d={b.d}
          stroke={b.c}
          strokeWidth={b.w}
          strokeLinecap="round"
          opacity={b.o}
        />
      ))}
      <path
        d="M52 28C44 18 48 6 60 4C62 16 66 20 74 26C64 32 58 34 52 28Z"
        fill="#395B42"
        opacity="0.72"
      />
      <path
        d="M48 34C34 32 24 40 24 52C36 52 44 48 52 46C52 40 50 36 48 34Z"
        fill="#4A6D51"
        opacity="0.68"
      />
      <circle cx="52" cy="33" r="5" fill="#89212B" opacity="0.82" />
      <circle cx="60" cy="38" r="4.2" fill="#9E2D38" opacity="0.78" />
      <circle cx="48" cy="43" r="4" fill="#7D1B24" opacity="0.8" />
      <circle cx="50.5" cy="31.5" r="1.4" fill="#F9E8E5" opacity="0.75" />
      <path d="M126 60V108" stroke="#9B8265" strokeWidth="1" opacity="0.55" />
      <path
        d="M126 106L128.5 113.5L136 116L128.5 118.5L126 126L123.5 118.5L116 116L123.5 113.5L126 106Z"
        fill="#D6A954"
        opacity="0.82"
        className="animate-star-pulse"
        style={{ transformOrigin: '126px 116px' }}
      />
      <path d="M84 48V82" stroke="#89212B" strokeWidth="1" opacity="0.38" />
      <circle cx="84" cy="85" r="4.2" fill="#D9B061" opacity="0.68" />
    </svg>
  );
}

export function FloatingDecorations({ snowEnabled, lightsOn }: FloatingDecorationsProps) {
  return (
    <>
      {/* Background paper grain, risograph texture, and corner pine sprigs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
        <img
          src={CHRISTMAS_ASSETS.paperScan}
          alt=""
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover opacity-[0.075] mix-blend-multiply select-none"
        />
        <div className="paper-grain-overlay absolute inset-0 opacity-90" />
        <PineCornerSprig className="animate-corner-sway absolute -top-2 -left-4 w-44 sm:w-56 md:w-64 opacity-85" />
        <PineCornerSprig className="animate-corner-sway-rev absolute -top-2 -right-4 w-44 sm:w-56 md:w-64 opacity-80" />
      </div>

      {/* Foreground animated snow, stars, petals & golden dust motes continuing even OVER opened gifts/photos */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-[60]" aria-hidden="true">
        {lightsOn &&
          GOLDEN_MOTES.map((m, idx) => (
            <span
              key={idx}
              className="mote-particle absolute rounded-full"
              style={
                {
                  left: m.left,
                  top: m.top,
                  width: `${m.size}px`,
                  height: `${m.size}px`,
                  background:
                    'radial-gradient(circle, rgba(240,196,104,0.92) 0%, rgba(240,196,104,0.2) 60%, transparent 100%)',
                  boxShadow: '0 0 12px rgba(231, 185, 93, 0.55)',
                  '--mote-x': m.x,
                  '--mote-y': m.y,
                  animation: `mote-glow ${m.dur} ease-in-out ${m.delay} infinite`,
                } as React.CSSProperties
              }
            />
          ))}

        {snowEnabled &&
          SNOWFLAKES.map((f, idx) => (
            <span
              key={idx}
              className="snow-particle absolute -top-6 will-change-transform"
              style={
                {
                  left: f.left,
                  '--flake-drift': f.drift,
                  '--flake-opacity': f.opacity,
                  animation: `snow-fall ${f.duration} linear ${f.delay} infinite`,
                } as React.CSSProperties
              }
            >
              {f.kind === 'star' && (
                <svg
                  width={f.size}
                  height={f.size}
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12 2L14 10L22 12L14 14L12 22L10 14L2 12L10 10L12 2Z"
                    fill="#C89E53"
                    opacity="0.72"
                  />
                </svg>
              )}
              {f.kind === 'spark' && (
                <svg
                  width={f.size}
                  height={f.size}
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M10 1V19M1 10H19M3.5 3.5L16.5 16.5M16.5 3.5L3.5 16.5"
                    stroke="#E8DFD3"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    opacity="0.78"
                  />
                </svg>
              )}
              {f.kind === 'petal' && (
                <span
                  className="block rounded-full"
                  style={{
                    width: `${f.size * 0.72}px`,
                    height: `${f.size * 0.72}px`,
                    backgroundColor: 'rgba(137, 33, 43, 0.36)',
                  }}
                />
              )}
              {f.kind === 'dot' && (
                <span
                  className="block rounded-full"
                  style={{
                    width: `${f.size}px`,
                    height: `${f.size}px`,
                    backgroundColor: 'rgba(255, 252, 245, 0.94)',
                    boxShadow: '0 0 6px rgba(176, 159, 138, 0.42)',
                  }}
                />
              )}
            </span>
          ))}
      </div>
    </>
  );
}
