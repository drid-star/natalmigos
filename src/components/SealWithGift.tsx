import { CHRISTMAS_ASSETS, type WrappingPaper } from '../data/christmasContent';

interface SealWithGiftProps {
  wrapping: WrappingPaper;
  onClick: () => void;
}

export function SealWithGift({ wrapping, onClick }: SealWithGiftProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Abrir os presentes da foquinha com senha"
      title="Clique para digitar sua senha"
      className="group relative flex flex-col items-center justify-end cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#89212B]/40 focus-visible:ring-offset-4 focus-visible:ring-offset-transparent rounded-2xl"
    >
      <div className="relative flex flex-col items-center w-[215px] sm:w-[238px] md:w-[258px]">
        {/* Watercolor baby seal with transparent background (no white box) */}
        <div className="relative z-10 w-[198px] sm:w-[222px] md:w-[238px] -mb-[88px] sm:-mb-[96px] md:-mb-[102px] animate-seal-breathe transition-transform duration-500 ease-out group-hover:-translate-y-1.5">
          <img
            src={CHRISTMAS_ASSETS.sealHolder}
            alt="Foquinha em aquarela com guirlanda de azevinho segurando o presente de Natal"
            referrerPolicy="no-referrer"
            className="w-full h-auto object-contain drop-shadow-[0_12px_18px_rgba(50,42,37,0.14)]"
          />
        </div>

        {/* Single wrapped gift parcel held in front of the baby seal */}
        <div className="relative z-20 w-[154px] h-[126px] sm:w-[168px] sm:h-[138px] md:w-[180px] md:h-[146px] transition-transform duration-300 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.03]">
          {/* Main wrapped box body */}
          <div className="absolute left-[3%] right-[3%] bottom-0 top-[18%] overflow-hidden rounded-[4px] shadow-[0_12px_20px_-8px_rgba(50,42,37,0.34),inset_0_0_0_1px_rgba(50,42,37,0.14)]">
            <img
              src={wrapping.image}
              alt=""
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, rgba(50,42,37,0.14) 0%, rgba(255,255,255,0.12) 48%, rgba(50,42,37,0.18) 100%)',
              }}
            />
          </div>

          {/* Horizontal satin ribbon */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[3%] right-[3%] top-[61%] h-[15px] -translate-y-1/2 z-[25] shadow-[0_2px_4px_rgba(50,42,37,0.22)]"
            style={{
              background: `linear-gradient(180deg, ${wrapping.ribbonDark} 0%, ${wrapping.ribbonLight} 35%, ${wrapping.ribbon} 68%, ${wrapping.ribbonDark} 100%)`,
            }}
          />

          {/* Vertical satin ribbon */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[18%] bottom-0 left-1/2 w-[18px] -translate-x-1/2 z-[26] shadow-[0_2px_5px_rgba(50,42,37,0.2)]"
            style={{
              background: `linear-gradient(90deg, ${wrapping.ribbonDark} 0%, ${wrapping.ribbonLight} 38%, ${wrapping.ribbon} 68%, ${wrapping.ribbonDark} 100%)`,
            }}
          />

          {/* Box lid wrapped in matching user pattern */}
          <div className="absolute left-0 right-0 top-[4%] h-[24%] rounded-[4px] overflow-hidden z-30 shadow-[0_6px_12px_-4px_rgba(50,42,37,0.34),inset_0_0_0_1px_rgba(50,42,37,0.16)]">
            <img
              src={wrapping.image}
              alt=""
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(255,255,255,0.24) 0%, transparent 45%, rgba(50,42,37,0.18) 100%)',
              }}
            />
            <div
              className="absolute inset-y-0 left-1/2 w-[18px] -translate-x-1/2 shadow-[0_1px_3px_rgba(50,42,37,0.24)]"
              style={{
                background: `linear-gradient(90deg, ${wrapping.ribbonDark} 0%, ${wrapping.ribbonLight} 38%, ${wrapping.ribbon} 68%, ${wrapping.ribbonDark} 100%)`,
              }}
            />
          </div>

          {/* Plush satin bow */}
          <svg
            viewBox="0 0 110 54"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="pointer-events-none absolute -top-[28px] left-1/2 w-[108px] -translate-x-1/2 z-[35] drop-shadow-[0_4px_6px_rgba(50,42,37,0.25)] transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-[-2deg]"
          >
            <path d="M53 34 C38 6, 6 8, 13 30 C19 45, 38 41, 53 34 Z" fill={wrapping.ribbon} />
            <path d="M57 34 C72 6, 104 8, 97 30 C91 45, 72 41, 57 34 Z" fill={wrapping.ribbon} />
            <path
              d="M22 22 C31 16, 42 20, 49 31"
              stroke={wrapping.ribbonLight}
              strokeWidth="3.2"
              strokeLinecap="round"
              opacity="0.7"
            />
            <path
              d="M88 22 C79 16, 68 20, 61 31"
              stroke={wrapping.ribbonLight}
              strokeWidth="3.2"
              strokeLinecap="round"
              opacity="0.7"
            />
            <path d="M51 35 C42 44, 34 48, 25 51" stroke={wrapping.ribbonDark} strokeWidth="6.5" strokeLinecap="round" />
            <path d="M59 35 C68 44, 76 48, 85 51" stroke={wrapping.ribbonDark} strokeWidth="6.5" strokeLinecap="round" />
            <ellipse cx="55" cy="34" rx="8.5" ry="7" fill={wrapping.ribbonDark} />
            <ellipse cx="53.5" cy="32" rx="3.4" ry="2.2" fill={wrapping.ribbonLight} opacity="0.58" />
          </svg>

          {/* Ground shadow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-3 inset-x-1 h-4 rounded-full bg-[#322A25]/18 blur-[6px] z-0"
          />
        </div>
      </div>
    </button>
  );
}
