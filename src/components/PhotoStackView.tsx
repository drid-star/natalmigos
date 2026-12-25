import { useCallback, useEffect, useRef, useState } from 'react';

interface PhotoStackViewProps {
  images: string[];
  imageAlt: string;
  backMessageLines: string[];
}

interface PushTransition {
  exitingIndex: number;
  dir: 1 | -1;
}

const BACK_TILTS = [5.8, -5.2, 4.2];
const DRAG_PUSH_THRESHOLD = 72;

function getCardFrameDimensions(ratio: number) {
  if (ratio >= 1.15) {
    // Landscape
    return {
      width: 'min(82vw, 720px)',
      maxHeight: '78vh',
    };
  }
  if (ratio <= 0.85) {
    // Portrait (e.g. tall woodland animals postcard)
    return {
      width: 'min(76vw, 450px)',
      maxHeight: '78vh',
    };
  }
  // Square-ish
  return {
    width: 'min(80vw, 540px)',
    maxHeight: '78vh',
  };
}

export function PhotoStackView({
  images,
  imageAlt,
  backMessageLines,
}: PhotoStackViewProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [ratios, setRatios] = useState<Record<string, number>>({});
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [pushState, setPushState] = useState<PushTransition | null>(null);

  const dragStartRef = useRef<{ x: number; y: number; moved: boolean } | null>(null);
  const pushTimerRef = useRef<number | null>(null);

  const total = images.length;

  useEffect(() => {
    setActiveIndex(0);
    setIsFlipped(false);
    setDragX(0);
    setIsDragging(false);
    setPushState(null);

    const nextRatios: Record<string, number> = {};
    images.forEach((src) => {
      const probe = new Image();
      probe.onload = () => {
        if (probe.naturalWidth > 0 && probe.naturalHeight > 0) {
          setRatios((prev) => ({
            ...prev,
            [src]: probe.naturalWidth / probe.naturalHeight,
          }));
        }
      };
      probe.src = src;
      nextRatios[src] = 4 / 3;
    });

    return () => {
      if (pushTimerRef.current !== null) {
        window.clearTimeout(pushTimerRef.current);
      }
    };
  }, [images]);

  const triggerPush = useCallback(
    (dir: 1 | -1 = 1) => {
      if (total < 2 || pushState !== null) return;
      const exitingIndex = activeIndex;
      const nextIndex = (activeIndex + (dir > 0 ? 1 : -1) + total) % total;

      setIsFlipped(false);
      setIsDragging(false);
      setDragX(0);
      setPushState({ exitingIndex, dir });
      setActiveIndex(nextIndex);

      if (pushTimerRef.current !== null) {
        window.clearTimeout(pushTimerRef.current);
      }
      pushTimerRef.current = window.setTimeout(() => {
        setPushState(null);
        pushTimerRef.current = null;
      }, 540);
    },
    [activeIndex, total, pushState]
  );

  useEffect(() => {
    if (total < 2) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        triggerPush(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        triggerPush(-1);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [total, triggerPush]);

  const handleFrontPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (total < 2 || pushState !== null) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartRef.current = { x: e.clientX, y: e.clientY, moved: false };
    setIsDragging(true);
  };

  const handleFrontPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    if (!dragStartRef.current.moved && Math.hypot(dx, dy) > 8) {
      dragStartRef.current.moved = true;
    }
    if (dragStartRef.current.moved) {
      setDragX(dx);
    }
  };

  const handleFrontPointerUp = () => {
    const start = dragStartRef.current;
    dragStartRef.current = null;
    if (!start) return;

    if (start.moved && Math.abs(dragX) >= DRAG_PUSH_THRESHOLD) {
      triggerPush(dragX > 0 ? 1 : -1);
      return;
    }

    setIsDragging(false);
    setDragX(0);
    if (!start.moved) {
      setIsFlipped((v) => !v);
    }
  };

  const dragProgress = Math.min(1, Math.abs(dragX) / 220);

  return (
    <div
      className="relative z-10 flex items-center justify-center animate-letter-unfold pointer-events-none"
      style={{
        width: 'min(92vw, 760px)',
        height: 'min(82vh, 620px)',
      }}
    >
      {images.map((src, idx) => {
        const ratio = ratios[src] ?? 4 / 3;
        const dims = getCardFrameDimensions(ratio);
        const isActive = idx === activeIndex;
        const isExiting = pushState?.exitingIndex === idx;
        const stackOffset = (idx - activeIndex + total) % total;

        let transform = '';
        let opacity = 1;
        let filter = 'none';
        let zIndex = 10;
        let transition =
          'transform 580ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease, filter 420ms ease';

        if (isActive) {
          zIndex = 30;
          if (isDragging) {
            transition = 'none';
            const rotateDeg = Math.max(-14, Math.min(14, dragX * 0.045));
            transform = `translate3d(${dragX}px, ${-Math.abs(dragX) * 0.06}px, 0) rotate(${rotateDeg}deg) scale(1)`;
          } else {
            transform = 'translate3d(0px, 0px, 0) rotate(0deg) scale(1)';
          }
        } else if (isExiting && pushState) {
          zIndex = 40;
          const dir = pushState.dir;
          transition =
            'transform 540ms cubic-bezier(0.22, 1, 0.36, 1), opacity 480ms ease';
          transform = `translate3d(${dir * 62}%, -20px, 0) rotate(${dir * 13}deg) scale(0.91)`;
          opacity = 0.06;
        } else {
          zIndex = Math.max(1, 20 - stackOffset);
          const frontRatio = ratios[images[activeIndex]] ?? 4 / 3;
          const frontApproxW = frontRatio >= 1.15 ? 720 : frontRatio <= 0.85 ? 450 : 540;
          const backApproxW = ratio >= 1.15 ? 720 : ratio <= 0.85 ? 450 : 540;
          const widthCompensation = Math.max(0, (frontApproxW - backApproxW) * 0.5);
          const tilt = BACK_TILTS[(stackOffset - 1) % BACK_TILTS.length];
          const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;
          const scaleFactor = isMobile ? 0.35 : 1;
          const baseX =
            (stackOffset === 1 ? 76 + widthCompensation : -58 - widthCompensation) *
            scaleFactor *
            (1 - dragProgress * 0.72);
          const baseY = (stackOffset === 1 ? 22 : -14) * scaleFactor * (1 - dragProgress * 0.72);
          const interpTilt = (tilt + (stackOffset === 1 ? 2.4 : -1.6)) * (1 - dragProgress * 0.78);
          const interpScale = (stackOffset === 1 ? 0.94 : 0.9) + dragProgress * 0.06;
          transform = `translate3d(${baseX}px, ${baseY}px, 0) rotate(${interpTilt}deg) scale(${interpScale})`;
          filter = `brightness(${0.95 + dragProgress * 0.05})`;
          if (isDragging) {
            transition = 'none';
          }
        }

        const showBack = isActive && isFlipped;

        return (
          <div
            key={`${src}-${idx}`}
            style={{
              position: 'absolute',
              width: dims.width,
              maxHeight: dims.maxHeight,
              aspectRatio: `${ratio}`,
              zIndex,
              opacity,
              filter,
              transform,
              transition,
              perspective: '1600px',
              touchAction: isActive && total > 1 ? 'pan-y' : 'auto',
            }}
            className={
              isActive
                ? total > 1
                  ? 'pointer-events-auto cursor-grab active:cursor-grabbing select-none'
                  : 'pointer-events-auto cursor-pointer select-none'
                : 'pointer-events-auto cursor-pointer select-none'
            }
            onPointerDown={isActive ? handleFrontPointerDown : undefined}
            onPointerMove={isActive ? handleFrontPointerMove : undefined}
            onPointerUp={isActive ? handleFrontPointerUp : undefined}
            onPointerCancel={isActive ? handleFrontPointerUp : undefined}
            onClick={
              !isActive && !isExiting
                ? (e) => {
                    e.stopPropagation();
                    triggerPush(1);
                  }
                : undefined
            }
            role="button"
            tabIndex={0}
            aria-label={
              isActive
                ? isFlipped
                  ? 'Virar para a frente da foto'
                  : total > 1
                    ? 'Arraste para empurrar e ver o cartão postal, ou clique para virar a foto'
                    : 'Virar a foto para ler o verso'
                : 'Empurrar foto da frente para ver este cartão postal'
            }
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                if (isActive) {
                  setIsFlipped((v) => !v);
                } else {
                  triggerPush(1);
                }
              }
            }}
          >
            <div
              className="relative h-full w-full"
              style={{
                transformStyle: 'preserve-3d',
                transition: 'transform 760ms cubic-bezier(0.22, 1, 0.36, 1)',
                transform: showBack ? 'rotateY(180deg)' : 'rotateY(0deg)',
              }}
            >
              {/* FRONT: Pure frameless photograph or vintage postcard */}
              <div
                className="absolute inset-0 overflow-hidden rounded-[2px] shadow-[0_28px_70px_-16px_rgba(24,18,14,0.62),0_6px_18px_rgba(24,18,14,0.28)]"
                style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
              >
                <img
                  src={src}
                  alt={idx === 0 ? imageAlt : `Cartão postal — ${imageAlt}`}
                  draggable={false}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover select-none"
                />
              </div>

              {/* BACK: Warm vintage photo paper back with handwritten message */}
              <div
                className="absolute inset-0 overflow-y-auto rounded-[2px] shadow-[0_28px_70px_-16px_rgba(24,18,14,0.58),0_6px_18px_rgba(24,18,14,0.24)] flex flex-col items-center justify-center p-8 sm:p-12 text-center"
                style={{
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                  backgroundColor: '#F5EFE2',
                  backgroundImage:
                    'radial-gradient(ellipse 80% 60% at 20% 15%, rgba(255,255,255,0.48), transparent 65%), radial-gradient(ellipse 70% 60% at 85% 88%, rgba(220,210,192,0.42), transparent 65%)',
                }}
              >
                <div className="space-y-4 max-w-md font-[family-name:var(--font-handwriting)] text-[#322A25]">
                  {backMessageLines.map((line, i) => (
                    <p
                      key={i}
                      className={
                        i === 0
                          ? 'text-[36px] sm:text-[46px] leading-[1.12] font-medium text-[#2D4A36]'
                          : 'text-[26px] sm:text-[32px] leading-[1.35] text-[#3B3028]'
                      }
                    >
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
