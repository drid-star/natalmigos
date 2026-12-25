import { useCallback, useEffect, useRef, useState } from 'react';
import type { GiftItem } from '../data/christmasContent';
import { PhotoStackView } from './PhotoStackView';

interface PaperUnwrapViewProps {
  item: GiftItem | null;
  alreadyOpened: boolean;
  onComplete: (item: GiftItem) => void;
  onClose: () => void;
}

function drawJaggedTearPolygon(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  seed: number
) {
  const points = 18;
  ctx.beginPath();
  for (let i = 0; i <= points; i++) {
    const angle = (i / points) * Math.PI * 2;
    const jitter =
      0.72 + Math.abs(Math.sin(angle * 4.7 + seed * 1.9)) * 0.42 + Math.cos(angle * 9.3 + seed) * 0.14;
    const px = cx + Math.cos(angle) * rx * jitter;
    const py = cy + Math.sin(angle) * ry * jitter;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

export function PaperUnwrapView({
  item,
  alreadyOpened,
  onComplete,
  onClose,
}: PaperUnwrapViewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawingRef = useRef(false);
  const tearCountRef = useRef(0);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const [tearProgress, setTearProgress] = useState(alreadyOpened ? 1 : 0);
  const [isRevealed, setIsRevealed] = useState(alreadyOpened);
  const [paperFading, setPaperFading] = useState(false);
  const [isPhotoFlipped, setIsPhotoFlipped] = useState(false);
  const [photoRatio, setPhotoRatio] = useState<number>(4 / 3);

  const canvasDims = item
    ? item.size === 'alto'
      ? { w: 360, h: 460 }
      : item.size === 'livro'
        ? { w: 460, h: 330 }
        : item.size === 'envelope'
          ? { w: 460, h: 300 }
          : item.size === 'pequeno'
            ? { w: 320, h: 320 }
            : { w: 380, h: 380 }
    : { w: 380, h: 380 };

  const paintInitialWrapper = useCallback(() => {
    if (!item || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { w, h } = canvasDims;
    canvas.width = w;
    canvas.height = h;

    const drawFallbackPaper = () => {
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = item.wrapping.boxInterior;
      ctx.fillRect(0, 0, w, h);
    };

    const drawDecorations = () => {
      ctx.save();
      ctx.globalCompositeOperation = 'source-over';

      const vCrease = ctx.createLinearGradient(w * 0.48, 0, w * 0.52, 0);
      vCrease.addColorStop(0, 'rgba(50,42,37,0)');
      vCrease.addColorStop(0.45, 'rgba(50,42,37,0.12)');
      vCrease.addColorStop(0.55, 'rgba(255,255,255,0.22)');
      vCrease.addColorStop(1, 'rgba(50,42,37,0)');
      ctx.fillStyle = vCrease;
      ctx.fillRect(w * 0.46, 0, w * 0.08, h);

      const hCrease = ctx.createLinearGradient(0, h * 0.46, 0, h * 0.52);
      hCrease.addColorStop(0, 'rgba(50,42,37,0)');
      hCrease.addColorStop(0.45, 'rgba(50,42,37,0.1)');
      hCrease.addColorStop(0.55, 'rgba(255,255,255,0.2)');
      hCrease.addColorStop(1, 'rgba(50,42,37,0)');
      ctx.fillStyle = hCrease;
      ctx.fillRect(0, h * 0.44, w, h * 0.1);

      const edgeGrad = ctx.createLinearGradient(0, 0, w, 0);
      edgeGrad.addColorStop(0, 'rgba(50,42,37,0.18)');
      edgeGrad.addColorStop(0.06, 'rgba(255,255,255,0.08)');
      edgeGrad.addColorStop(0.94, 'rgba(50,42,37,0)');
      edgeGrad.addColorStop(1, 'rgba(50,42,37,0.2)');
      ctx.fillStyle = edgeGrad;
      ctx.fillRect(0, 0, w, h);

      const ribGrad = ctx.createLinearGradient(w / 2 - 9, 0, w / 2 + 9, 0);
      ribGrad.addColorStop(0, item.wrapping.ribbonDark);
      ribGrad.addColorStop(0.38, item.wrapping.ribbonLight);
      ribGrad.addColorStop(0.7, item.wrapping.ribbon);
      ribGrad.addColorStop(1, item.wrapping.ribbonDark);
      ctx.fillStyle = ribGrad;
      ctx.fillRect(w / 2 - 8, 0, 16, h);

      // Small perforated stamp corner
      ctx.save();
      ctx.translate(w - 78, h - 86);
      ctx.rotate(-0.08);
      ctx.shadowColor = 'rgba(50,42,37,0.26)';
      ctx.shadowBlur = 7;
      ctx.shadowOffsetY = 2;
      ctx.fillStyle = '#FCF9F2';
      ctx.fillRect(0, 0, 56, 66);
      ctx.shadowColor = 'transparent';
      ctx.strokeStyle = 'rgba(45,74,54,0.42)';
      ctx.setLineDash([3, 2]);
      ctx.lineWidth = 1;
      ctx.strokeRect(4, 4, 48, 58);
      ctx.setLineDash([]);
      ctx.fillStyle = '#DDE6EE';
      ctx.fillRect(8, 10, 40, 36);
      ctx.fillStyle = '#89212B';
      ctx.beginPath();
      ctx.arc(25, 22, 3.2, 0, Math.PI * 2);
      ctx.arc(31, 22, 3.2, 0, Math.PI * 2);
      ctx.moveTo(22.2, 23.5);
      ctx.lineTo(28, 30.5);
      ctx.lineTo(33.8, 23.5);
      ctx.fill();
      ctx.fillStyle = '#2D4A36';
      ctx.font = '600 8px "Cormorant Garamond", Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(item.stampLabel, 28, 56);
      ctx.restore();

      ctx.restore();
    };

    const img = new Image();
    img.referrerPolicy = 'no-referrer';
    img.onload = () => {
      ctx.globalCompositeOperation = 'source-over';
      const scale = Math.max(w / img.width, h / img.height);
      const sw = img.width * scale;
      const sh = img.height * scale;
      ctx.drawImage(img, (w - sw) / 2, (h - sh) / 2, sw, sh);
      drawDecorations();
    };
    img.onerror = () => {
      drawFallbackPaper();
      drawDecorations();
    };
    img.src = item.wrapping.image;
  }, [item, canvasDims.w, canvasDims.h]);

  useEffect(() => {
    if (!item) return;
    tearCountRef.current = 0;
    lastPointRef.current = null;
    setPaperFading(false);
    setIsPhotoFlipped(false);

    if (item.image) {
      const probe = new Image();
      probe.onload = () => {
        if (probe.naturalWidth > 0 && probe.naturalHeight > 0) {
          setPhotoRatio(probe.naturalWidth / probe.naturalHeight);
        }
      };
      probe.src = item.image;
    }

    if (alreadyOpened) {
      setIsRevealed(true);
      setTearProgress(1);
    } else {
      setIsRevealed(false);
      setTearProgress(0);
      paintInitialWrapper();
    }

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [item, alreadyOpened, paintInitialWrapper, onClose]);

  const finishUnwrap = useCallback(() => {
    if (!item || isRevealed) return;
    setPaperFading(true);
    window.setTimeout(() => {
      setIsRevealed(true);
      setTearProgress(1);
      onComplete(item);
    }, 460);
  }, [item, isRevealed, onComplete]);

  const estimateTornFraction = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return 0;
    const ctx = canvas.getContext('2d');
    if (!ctx) return 0;
    const { width, height } = canvas;
    const data = ctx.getImageData(0, 0, width, height).data;
    let transparent = 0;
    let total = 0;
    for (let i = 3; i < data.length; i += 32) {
      total++;
      if (data[i] < 128) transparent++;
    }
    return total > 0 ? transparent / total : 0;
  }, []);

  const tearAt = useCallback(
    (clientX: number, clientY: number, isClickBurst = false) => {
      const canvas = canvasRef.current;
      if (!canvas || isRevealed || paperFading) return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const x = ((clientX - rect.left) / rect.width) * canvas.width;
      const y = ((clientY - rect.top) / rect.height) * canvas.height;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      tearCountRef.current += 1;
      const seed = tearCountRef.current * 2.3 + x * 0.03 + y * 0.02;
      const baseRx = isClickBurst ? 68 : 42;
      const baseRy = isClickBurst ? 56 : 36;

      ctx.save();
      ctx.globalCompositeOperation = 'source-atop';
      drawJaggedTearPolygon(ctx, x + 2, y + 3, baseRx + 11, baseRy + 10, seed);
      ctx.fillStyle = 'rgba(255, 253, 248, 0.94)';
      ctx.shadowColor = 'rgba(50,42,37,0.28)';
      ctx.shadowBlur = 6;
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.globalCompositeOperation = 'destination-out';
      drawJaggedTearPolygon(ctx, x, y, baseRx, baseRy, seed);
      ctx.fill();
      ctx.restore();

      const progress = estimateTornFraction();
      setTearProgress(progress);

      if (progress >= 0.42 || (isClickBurst && tearCountRef.current >= 5)) {
        finishUnwrap();
      }
    },
    [isRevealed, paperFading, estimateTornFraction, finishUnwrap]
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    isDrawingRef.current = true;
    lastPointRef.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
    tearAt(e.clientX, e.clientY, true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const prev = lastPointRef.current;
    if (!prev || Math.hypot(e.clientX - prev.x, e.clientY - prev.y) > 22) {
      lastPointRef.current = { x: e.clientX, y: e.clientY };
      tearAt(e.clientX, e.clientY, false);
    }
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
    lastPointRef.current = null;
  };

  if (!item) return null;

  // Build handwritten back-of-photo message from title + paragraphs
  const backMessageLines: string[] = [];
  if (item.title) backMessageLines.push(item.title);
  if (item.paragraphs.length > 0) backMessageLines.push(...item.paragraphs);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
    >
      {/* Clicking anywhere outside closes */}
      <button
        type="button"
        aria-label="Fechar"
        onClick={onClose}
        className="absolute inset-0 bg-[#2C241F]/44 backdrop-blur-[3px] cursor-pointer transition-opacity"
      />

      {!isRevealed ? (
        /* INTERACTIVE PAPER-TEARING UNWRAP STAGE */
        <div className="relative z-10 flex flex-col items-center max-w-full animate-letter-unfold pointer-events-auto">
          <p className="mb-4 font-[family-name:var(--font-display)] text-[22px] sm:text-[25px] italic tracking-wide text-[#FCF9F2] drop-shadow-[0_2px_6px_rgba(32,26,22,0.5)]">
            Rasgue ou clique no papel para abrir
          </p>

          <div
            className="relative rounded-[4px] overflow-hidden shadow-[0_26px_60px_-16px_rgba(32,26,22,0.52)]"
            style={{
              width: `min(90vw, ${canvasDims.w}px)`,
              aspectRatio: `${canvasDims.w} / ${canvasDims.h}`,
            }}
          >
            {/* Preview beneath the ripped wrapping paper */}
            <div className="letter-paper absolute inset-0 flex flex-col items-center justify-center p-5 text-center select-none">
              {item.type === 'carta' && item.stampImage ? (
                <img
                  src={item.stampImage}
                  alt="Selo de foca"
                  referrerPolicy="no-referrer"
                  className="w-[126px] sm:w-[148px] h-auto object-contain mb-3 rotate-[3deg] drop-shadow-[0_3px_8px_rgba(50,42,37,0.28)]"
                />
              ) : item.type === 'imagem' && item.images && item.images.length > 1 ? (
                <div className="relative h-[74%] w-[86%] flex items-center justify-center">
                  <img
                    src={item.images[1]}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="absolute max-h-[88%] max-w-[78%] object-contain translate-x-5 translate-y-2 rotate-[6deg] shadow-[0_8px_18px_rgba(50,42,37,0.28)]"
                  />
                  <img
                    src={item.images[0]}
                    alt={item.imageAlt}
                    referrerPolicy="no-referrer"
                    className="relative z-10 max-h-[90%] max-w-[82%] object-contain -translate-x-2 -rotate-[2deg] shadow-[0_10px_22px_rgba(50,42,37,0.34)]"
                  />
                </div>
              ) : (
                item.image && (
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    referrerPolicy="no-referrer"
                    className={`max-h-[70%] max-w-[85%] object-contain mb-2 ${
                      item.type === 'imagem' ? '' : 'mix-blend-multiply'
                    }`}
                  />
                )
              )}
              {item.type !== 'imagem' && (
                <h3 className="font-[family-name:var(--font-display)] text-[24px] font-semibold text-[#2D4A36] text-balance">
                  {item.title}
                </h3>
              )}
            </div>

            <canvas
              ref={canvasRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className={`relative z-10 h-full w-full touch-none cursor-grab active:cursor-grabbing transition-all duration-500 ease-out ${
                paperFading ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
              }`}
            />
          </div>

          <div className="mt-5 flex items-center gap-5 text-[13.5px] font-[family-name:var(--font-display)] text-[#FCF9F2]/92">
            <span className="tabular-nums">
              {Math.min(100, Math.round((tearProgress / 0.42) * 100))}% rasgado
            </span>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={finishUnwrap}
              className="underline underline-offset-4 hover:text-[#F6D585] transition-colors cursor-pointer"
            >
              Abrir tudo
            </button>
          </div>
        </div>
      ) : item.type === 'imagem' && item.isCutout ? (
        /* TRANSPARENT CUTOUT GIFT (e.g. plushie) — floats framelessly with silhouette drop-shadow */
        item.paragraphs.length > 0 ? (
          <div
            className="relative z-10 animate-letter-unfold"
            style={{
              perspective: '1600px',
              width: photoRatio >= 1 ? 'min(84vw, 520px)' : 'min(82vw, 420px)',
              maxHeight: '80vh',
              aspectRatio: `${photoRatio}`,
            }}
          >
            <button
              type="button"
              onClick={() => setIsPhotoFlipped((v) => !v)}
              aria-label={isPhotoFlipped ? 'Virar para a frente' : 'Virar para ler a mensagem'}
              className="relative h-full w-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FCF9F2]/70"
              style={{
                transformStyle: 'preserve-3d',
                transition: 'transform 760ms cubic-bezier(0.22, 1, 0.36, 1)',
                transform: isPhotoFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
              }}
            >
              <div
                className="absolute inset-0 flex items-center justify-center"
                style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
              >
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain select-none drop-shadow-[0_24px_38px_rgba(24,18,14,0.52)]"
                  />
                )}
              </div>

              <div
                className="absolute inset-0 overflow-y-auto rounded-[4px] shadow-[0_28px_70px_-16px_rgba(24,18,14,0.58),0_6px_18px_rgba(24,18,14,0.24)] flex flex-col items-center justify-center p-8 sm:p-12 text-center"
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
                          ? 'text-[38px] sm:text-[48px] leading-[1.1] font-medium text-[#2D4A36]'
                          : 'text-[28px] sm:text-[34px] leading-[1.35] text-[#3B3028]'
                      }
                    >
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            </button>
          </div>
        ) : (
          <div className="relative z-10 animate-letter-unfold pointer-events-none flex items-center justify-center">
            {item.image && (
              <img
                src={item.image}
                alt={item.imageAlt}
                referrerPolicy="no-referrer"
                className="max-h-[78vh] max-w-[82vw] w-auto h-auto object-contain select-none drop-shadow-[0_24px_38px_rgba(24,18,14,0.52)]"
              />
            )}
          </div>
        )
      ) : item.type === 'imagem' && item.images && item.images.length > 1 ? (
        <PhotoStackView
          images={item.images}
          imageAlt={item.imageAlt}
          backMessageLines={backMessageLines}
        />
      ) : item.type === 'imagem' ? (
        /* REAL FLIPPABLE PHOTOGRAPH — zero borders, zero buttons, click photo to flip to handwritten back message, click anywhere outside to exit */
        <div
          className="relative z-10 animate-letter-unfold"
          style={{
            perspective: '1600px',
            width: photoRatio >= 1 ? 'min(88vw, 760px)' : 'min(86vw, 480px)',
            maxHeight: '82vh',
            aspectRatio: `${photoRatio}`,
          }}
        >
          <button
            type="button"
            onClick={() => setIsPhotoFlipped((v) => !v)}
            aria-label={isPhotoFlipped ? 'Virar para a frente da foto' : 'Virar a foto para ler o verso'}
            className="relative h-full w-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FCF9F2]/70 rounded-[3px]"
            style={{
              transformStyle: 'preserve-3d',
              transition: 'transform 760ms cubic-bezier(0.22, 1, 0.36, 1)',
              transform: isPhotoFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
            }}
          >
            {/* FRONT: Pure photograph */}
            <div
              className="absolute inset-0 overflow-hidden rounded-[2px] shadow-[0_28px_70px_-16px_rgba(24,18,14,0.62),0_6px_18px_rgba(24,18,14,0.28)]"
              style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
            >
              {item.image && (
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover select-none"
                />
              )}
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
                        ? 'text-[38px] sm:text-[48px] leading-[1.1] font-medium text-[#2D4A36]'
                        : 'text-[28px] sm:text-[34px] leading-[1.35] text-[#3B3028]'
                    }
                  >
                    {line}
                  </p>
                ))}
              </div>
            </div>
          </button>
        </div>
      ) : (
        /* LETTER OR LINK GIFT — clean parchment without header label strip, without buttons bar, and without drop caps */
        <article
          key={item.id}
          className={`animate-letter-unfold letter-paper relative z-10 w-full max-h-[88vh] overflow-y-auto rounded-[4px] p-7 sm:p-11 md:p-14 ${
            item.type === 'carta' ? 'max-w-2xl' : 'max-w-3xl'
          }`}
        >
          {item.type === 'carta' && (
            <div className="flex flex-col">
              <div className="flex items-start justify-between gap-5 sm:gap-8">
                <div className="min-w-0 pt-1">
                  <h2 className="font-[family-name:var(--font-display)] text-[30px] sm:text-[36px] leading-[1.15] font-semibold text-[#2D4A36] text-balance">
                    {item.title}
                  </h2>
                  <div aria-hidden="true" className="h-px w-16 bg-[#89212B]/38 my-5" />
                </div>

                {item.stampImage && (
                  <img
                    src={item.stampImage}
                    alt="Selo de foca"
                    referrerPolicy="no-referrer"
                    className="shrink-0 w-[108px] sm:w-[146px] h-auto object-contain rotate-[3deg] select-none drop-shadow-[0_4px_10px_rgba(50,42,37,0.22)]"
                  />
                )}
              </div>

              {item.salutation && (
                <p className="font-[family-name:var(--font-display)] text-[22px] italic text-[#89212B] mb-4">
                  {item.salutation}
                </p>
              )}
              <div className="space-y-4 font-[family-name:var(--font-body)] text-[15.5px] sm:text-[16px] leading-[1.82] text-[#322A25]">
                {item.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
                {(item.closing || item.signature) && (
                  <div className="mt-7 pt-5 border-t border-[#6E6055]/14 flex items-center justify-between gap-4">
                    <div>
                      {item.closing && (
                        <p className="font-[family-name:var(--font-body)] text-[14.5px] italic text-[#6E6055]">
                          {item.closing}
                        </p>
                      )}
                      {item.signature && (
                        <p className="font-[family-name:var(--font-display)] text-[23px] font-semibold text-[#2D4A36] mt-0.5">
                          {item.signature}
                        </p>
                      )}
                    </div>
                    <svg
                      width="42"
                      height="42"
                      viewBox="0 0 48 48"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                      className="shrink-0 drop-shadow-[0_4px_6px_rgba(100,21,29,0.25)]"
                    >
                      <path
                        d="M24 3C28 2 33 4 36 8C40 11 44 15 44 21C45 26 44 32 39 36C36 40 31 44 25 44C19 45 13 43 9 38C5 34 3 28 4 22C5 16 8 10 13 7C16 4 20 3 24 3Z"
                        fill="#89212B"
                      />
                      <circle cx="24" cy="24" r="14.5" stroke="#B6555E" strokeWidth="1.2" opacity="0.65" />
                      <text
                        x="24"
                        y="29"
                        textAnchor="middle"
                        fill="#F7E8E1"
                        fontSize="17"
                        fontStyle="italic"
                        fontFamily="Cormorant Garamond, Georgia, serif"
                      >
                        N
                      </text>
                    </svg>
                  </div>
                )}
            </div>
          )}

          {item.type === 'link' && (
            <div className="flex flex-col items-center text-center max-w-xl mx-auto py-4">
              {item.image && (
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  referrerPolicy="no-referrer"
                  className="max-h-[240px] w-auto object-contain mb-6"
                />
              )}
              <h2 className="font-[family-name:var(--font-display)] text-[32px] sm:text-[36px] leading-tight font-semibold text-[#2D4A36] text-balance">
                {item.title}
              </h2>
              <div aria-hidden="true" className="h-px w-16 bg-[#89212B]/38 my-5" />
              {item.paragraphs.length > 0 && (
                <div className="space-y-3 font-[family-name:var(--font-body)] text-[15.5px] leading-[1.8] text-[#322A25]">
                  {item.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              )}
              {item.linkUrl && (
                <a
                  href={item.linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex items-center gap-2 px-6 py-3 text-[15px] font-[family-name:var(--font-display)] font-semibold tracking-wide bg-[#89212B] text-[#FCF9F2] rounded-[2px] hover:bg-[#6E1820] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#89212B]/50"
                >
                  <span>{item.linkLabel || 'Abrir presente'}</span>
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M15 3h6v6" />
                    <path d="M10 14 21 3" />
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  </svg>
                </a>
              )}
            </div>
          )}
        </article>
      )}
    </div>
  );
}
