import {
  type GiftItem,
  type PackageSize,
  type PersonBundle,
} from '../data/christmasContent';

interface PersonGiftsScreenProps {
  bundle: PersonBundle;
  openedItemIds: string[];
  onSelectGift: (item: GiftItem) => void;
}

const BOX_DIMENSIONS: Record<
  PackageSize,
  { width: number; height: number; lidHeight: number; ribbonW: number; bowW: number }
> = {
  alto: { width: 152, height: 214, lidHeight: 34, ribbonW: 16, bowW: 92 },
  livro: { width: 244, height: 148, lidHeight: 28, ribbonW: 18, bowW: 112 },
  quadrado: { width: 188, height: 176, lidHeight: 32, ribbonW: 17, bowW: 104 },
  envelope: { width: 220, height: 120, lidHeight: 26, ribbonW: 15, bowW: 94 },
  pequeno: { width: 124, height: 116, lidHeight: 24, ribbonW: 13, bowW: 76 },
};

const PARCEL_TILTS = [-2.2, 1.6, -1.2, 2.4, -1.6, 1.2];

export function PersonGiftsScreen({
  bundle,
  openedItemIds,
  onSelectGift,
}: PersonGiftsScreenProps) {
  return (
    <div className="relative z-20 flex flex-col items-center justify-center min-h-screen w-full px-5 sm:px-8 py-12">
      {/* Only the wrapped Christmas gift boxes in varied large and small shapes */}
      <div className="w-full max-w-5xl flex flex-wrap items-end justify-center gap-8 sm:gap-12 md:gap-14 px-2">
        {bundle.items.map((item, idx) => {
          const box = BOX_DIMENSIONS[item.size];
          const isOpened = openedItemIds.includes(item.id);
          const tilt = PARCEL_TILTS[idx % PARCEL_TILTS.length];
          const { wrapping } = item;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectGift(item)}
              aria-label={`Abrir ${item.title}${isOpened ? ' (aberto)' : ''}`}
              className="group relative flex flex-col items-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#89212B]/45 focus-visible:ring-offset-6 focus-visible:ring-offset-[#F7F2E8] rounded-md pt-8 pb-2 transition-transform duration-300 ease-out hover:-translate-y-2.5 hover:scale-[1.03]"
              style={{
                transform: `rotate(${tilt}deg)`,
              }}
            >
              {/* True gift box shape: bow + overhanging lid + cross ribbons + wrapped body */}
              <div
                className="relative select-none"
                style={{
                  width: `${box.width}px`,
                  height: `${box.height}px`,
                }}
              >
                {/* Plush satin bow perched on top of the lid */}
                <svg
                  viewBox="0 0 110 54"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 -translate-x-1/2 z-[35] drop-shadow-[0_4px_6px_rgba(50,42,37,0.24)] transition-transform duration-300 ease-out group-hover:-translate-y-1.5 group-hover:rotate-[-3deg]"
                  style={{
                    width: `${box.bowW}px`,
                    top: `${-Math.round(box.bowW * 0.31)}px`,
                  }}
                >
                  <path d="M53 34 C38 6, 6 8, 13 30 C19 45, 38 41, 53 34 Z" fill={wrapping.ribbon} />
                  <path d="M57 34 C72 6, 104 8, 97 30 C91 45, 72 41, 57 34 Z" fill={wrapping.ribbon} />
                  <path
                    d="M22 22 C31 16, 42 20, 49 31"
                    stroke={wrapping.ribbonLight}
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    opacity="0.72"
                  />
                  <path
                    d="M88 22 C79 16, 68 20, 61 31"
                    stroke={wrapping.ribbonLight}
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    opacity="0.72"
                  />
                  <path d="M51 35 C42 44, 34 48, 25 51" stroke={wrapping.ribbonDark} strokeWidth="6.5" strokeLinecap="round" />
                  <path d="M59 35 C68 44, 76 48, 85 51" stroke={wrapping.ribbonDark} strokeWidth="6.5" strokeLinecap="round" />
                  <ellipse cx="55" cy="34" rx="8.5" ry="7" fill={wrapping.ribbonDark} />
                  <ellipse cx="53.5" cy="32" rx="3.4" ry="2.2" fill={wrapping.ribbonLight} opacity="0.58" />
                </svg>

                {/* Overhanging box lid */}
                <div
                  className={`absolute -left-[5px] -right-[5px] top-0 rounded-[3px] overflow-hidden z-30 shadow-[0_6px_12px_-4px_rgba(50,42,37,0.32),inset_0_0_0_1px_rgba(50,42,37,0.16)] transition-transform duration-300 ease-out origin-bottom-left ${
                    isOpened ? '-translate-y-1.5 -rotate-[2.5deg]' : 'group-hover:-translate-y-1'
                  }`}
                  style={{ height: `${box.lidHeight}px` }}
                >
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
                        'linear-gradient(180deg, rgba(255,255,255,0.24) 0%, transparent 48%, rgba(50,42,37,0.18) 100%)',
                    }}
                  />
                  {/* Vertical ribbon crossing the lid */}
                  <div
                    className="absolute inset-y-0 left-1/2 -translate-x-1/2 shadow-[0_1px_4px_rgba(50,42,37,0.22)]"
                    style={{
                      width: `${box.ribbonW}px`,
                      background: `linear-gradient(90deg, ${wrapping.ribbonDark} 0%, ${wrapping.ribbonLight} 38%, ${wrapping.ribbon} 68%, ${wrapping.ribbonDark} 100%)`,
                    }}
                  />
                </div>

                {/* Main wrapped gift box body */}
                <div
                  className="absolute left-0 right-0 bottom-0 rounded-b-[4px] overflow-hidden z-20 shadow-[0_16px_28px_-12px_rgba(50,42,37,0.34),inset_0_0_0_1px_rgba(50,42,37,0.14)]"
                  style={{ top: `${box.lidHeight - 4}px` }}
                >
                  <img
                    src={wrapping.image}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />

                  {/* Subtle lighting & cast shadow directly under the lid */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(50,42,37,0.24) 0%, rgba(50,42,37,0.04) 18%, transparent 72%, rgba(50,42,37,0.16) 100%), linear-gradient(90deg, rgba(50,42,37,0.14) 0%, rgba(255,255,255,0.1) 46%, rgba(50,42,37,0.18) 100%)',
                    }}
                  />

                  {/* Horizontal satin ribbon */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 shadow-[0_2px_4px_rgba(50,42,37,0.22)]"
                    style={{
                      height: `${Math.max(11, box.ribbonW - 3)}px`,
                      background: `linear-gradient(180deg, ${wrapping.ribbonDark} 0%, ${wrapping.ribbonLight} 35%, ${wrapping.ribbon} 68%, ${wrapping.ribbonDark} 100%)`,
                    }}
                  />

                  {/* Vertical satin ribbon */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 shadow-[0_2px_5px_rgba(50,42,37,0.22)]"
                    style={{
                      width: `${box.ribbonW}px`,
                      background: `linear-gradient(90deg, ${wrapping.ribbonDark} 0%, ${wrapping.ribbonLight} 38%, ${wrapping.ribbon} 68%, ${wrapping.ribbonDark} 100%)`,
                    }}
                  />
                </div>

                {/* Soft ground shadow beneath the gift box */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-3 left-2 right-2 h-4 rounded-full bg-[#322A25]/22 blur-[7px] z-0"
                />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
