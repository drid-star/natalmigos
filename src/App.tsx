import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import {
  WRAPPING_PAPERS,
  type GiftItem,
  type PersonBundle,
} from './data/christmasContent';
import { FloatingDecorations } from './components/FloatingDecorations';
import { FloatingPoems } from './components/FloatingPoems';
import { WatercolorTree } from './components/WatercolorTree';
import { SealWithGift } from './components/SealWithGift';

const PasswordModal = lazy(() =>
  import('./components/PasswordModal').then((m) => ({ default: m.PasswordModal }))
);
const PersonGiftsScreen = lazy(() =>
  import('./components/PersonGiftsScreen').then((m) => ({ default: m.PersonGiftsScreen }))
);
const PaperUnwrapView = lazy(() =>
  import('./components/PaperUnwrapView').then((m) => ({ default: m.PaperUnwrapView }))
);

const STORAGE_KEY = 'caderno-de-natal-opened-items';

function loadOpenedItems(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

export function App() {
  const [lightsOn, setLightsOn] = useState(true);
  const wrapIndex = 5;
  const [isPasswordOpen, setIsPasswordOpen] = useState(false);
  const [activeBundle, setActiveBundle] = useState<PersonBundle | null>(null);
  const [activeGift, setActiveGift] = useState<GiftItem | null>(null);
  const [openedItemIds, setOpenedItemIds] = useState<string[]>(() => loadOpenedItems());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(openedItemIds));
    } catch {
      // Ignore storage quota / privacy errors
    }
  }, [openedItemIds]);

  const handlePasswordMatch = useCallback((bundle: PersonBundle) => {
    setIsPasswordOpen(false);
    setActiveBundle(bundle);
    setActiveGift(null);
  }, []);

  const handleGiftComplete = useCallback((item: GiftItem) => {
    setOpenedItemIds((prev) => (prev.includes(item.id) ? prev : [...prev, item.id]));
  }, []);

  const currentWrapping = WRAPPING_PAPERS[wrapIndex % WRAPPING_PAPERS.length];

  return (
    <div className="relative min-h-screen w-full overflow-hidden flex items-center justify-center text-[#322A25] selection:bg-[#89212B]/15 selection:text-[#322A25]">
      <FloatingDecorations snowEnabled={true} lightsOn={lightsOn} />

      {!activeBundle && <FloatingPoems />}

      {!activeBundle ? (
        <main className="relative z-10 flex items-center justify-center w-full min-h-screen px-4 py-8 sm:py-10">
          <div className="relative flex flex-col sm:flex-row items-center sm:items-end justify-center gap-0 sm:gap-2 md:gap-4 max-w-[920px] w-full">
            <div className="relative z-10 shrink-0">
              <WatercolorTree
                lightsOn={lightsOn}
                onToggleLights={() => setLightsOn((v) => !v)}
              />
            </div>

            <div className="relative z-20 -mt-12 sm:mt-0 sm:-ml-16 md:-ml-20 sm:mb-3 shrink-0">
              <SealWithGift
                wrapping={currentWrapping}
                onClick={() => setIsPasswordOpen(true)}
              />
            </div>
          </div>
        </main>
      ) : (
        <Suspense fallback={null}>
          <PersonGiftsScreen
            bundle={activeBundle}
            openedItemIds={openedItemIds}
            onSelectGift={(item) => setActiveGift(item)}
          />
        </Suspense>
      )}

      {isPasswordOpen && (
        <Suspense fallback={null}>
          <PasswordModal
            isOpen={isPasswordOpen}
            onClose={() => setIsPasswordOpen(false)}
            onMatch={handlePasswordMatch}
          />
        </Suspense>
      )}

      {activeGift && (
        <Suspense fallback={null}>
          <PaperUnwrapView
            item={activeGift}
            alreadyOpened={openedItemIds.includes(activeGift.id)}
            onComplete={handleGiftComplete}
            onClose={() => setActiveGift(null)}
          />
        </Suspense>
      )}
    </div>
  );
}

export default App;
