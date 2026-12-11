import React, { useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { ArrowUp, Heart, MailOpen, Sparkles } from 'lucide-react';

interface LoveLetterEnvelopeProps {
  message: string;
}

const PEEL_DISTANCE_PX = 240;
const OPEN_THRESHOLD = 0.9;

export const LoveLetterEnvelope: React.FC<LoveLetterEnvelopeProps> = ({ message }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [progress, setProgress] = useState(0); // 0 -> 1 mientras abre el sobre
  const [isDragging, setIsDragging] = useState(false);
  const startYRef = useRef<number | null>(null);

  const completeOpen = () => {
    setIsOpen(true);
    setProgress(1);
    setIsDragging(false);
    startYRef.current = null;
    confetti({
      particleCount: 65,
      spread: 65,
      origin: { y: 0.6 },
      colors: ['#D62828', '#F7C5BE', '#F3E1B6', '#FFFFFF'],
    });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isOpen) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    startYRef.current = e.clientY;
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || startYRef.current === null || isOpen) return;
    const deltaUp = Math.max(0, startYRef.current - e.clientY);
    const nextProgress = Math.min(1, deltaUp / PEEL_DISTANCE_PX);
    setProgress(nextProgress);

    if (nextProgress >= OPEN_THRESHOLD) {
      completeOpen();
    }
  };

  const handlePointerUp = () => {
    if (!isDragging || isOpen) return;
    setIsDragging(false);
    startYRef.current = null;
    if (progress >= OPEN_THRESHOLD) {
      completeOpen();
    } else {
      setProgress(0);
    }
  };

  if (!isOpen) {
    const normalized = Math.min(1, progress / OPEN_THRESHOLD);
    const flapAngle = normalized * 170; // Solo se abre la solapa del sobre en 3D
    const sealScale = 1 + normalized * 0.14;
    const sealOpacity = Math.max(0, 1 - normalized * 1.15);
    const transitionStyle = isDragging ? 'none' : 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)';

    const hintText =
      normalized >= 0.68
        ? '¡Un poquito más, ya casi abre...!'
        : normalized >= 0.3
          ? 'Seguí despacio hacia arriba...'
          : 'Deslizá despacio hacia arriba para abrir el sobre';

    return (
      <div className="py-3 flex flex-col items-center select-none">
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={{ touchAction: 'none', perspective: '900px' }}
          role="slider"
          aria-label="Deslizá hacia arriba para abrir el sobre"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(normalized * 100)}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') completeOpen();
          }}
          className="relative w-full max-w-md cursor-grab active:cursor-grabbing pt-6"
        >
          {/* Cuerpo del sobre */}
          <div className="relative z-10 bg-crimson border-2 border-burgundy rounded-2xl p-6 sm:p-8 shadow-sticker overflow-visible text-center">
            {/* Interior oscuro del sobre que se ve al levantarse la solapa */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-24 bg-burgundy/80 rounded-t-xl pointer-events-none"
              style={{
                clipPath: 'polygon(0 0, 50% 100%, 100% 0)',
                opacity: Math.min(1, normalized * 1.3),
              }}
            />

            {/* Solapa 3D del sobre que se abre hacia arriba */}
            <div
              style={{
                transformOrigin: 'top center',
                transform: `rotateX(${flapAngle}deg)`,
                transition: transitionStyle,
                backfaceVisibility: 'hidden',
              }}
              className="absolute inset-x-0 top-0 h-24 z-20 pointer-events-none"
            >
              <div
                className="w-full h-full bg-crimson-hover border-b-2 border-burgundy rounded-t-xl"
                style={{ clipPath: 'polygon(0 0, 50% 100%, 100% 0)' }}
              />
            </div>

            {/* Sello de cera dorado sobre la solapa */}
            <div
              style={{
                transform: `translateY(${-normalized * 18}px) scale(${sealScale})`,
                opacity: sealOpacity,
                transition: transitionStyle,
              }}
              className={[
                'relative z-30 mt-5 mb-4 flex justify-center pointer-events-none',
                normalized >= 0.55 && isDragging ? 'animate-shake' : '',
              ].join(' ')}
            >
              <div className="w-16 h-16 rounded-full bg-goldBuckle border-2 border-burgundy shadow-sticker-sm flex items-center justify-center">
                <Heart className="w-8 h-8 text-crimson fill-crimson" />
              </div>
            </div>

            <div className="relative z-10 space-y-2 pt-1">
              <p className="font-display font-black text-xl sm:text-2xl text-surface drop-shadow-[0_1px_0_rgba(94,11,11,0.5)]">
                Tenés una carta cerrada 💌
              </p>

              <div className="inline-flex items-center gap-1.5 bg-burgundy/65 text-goldBuckle text-xs sm:text-sm font-extrabold px-3.5 py-1 rounded-full">
                <ArrowUp className="w-3.5 h-3.5 animate-bounce" />
                <span>{hintText}</span>
              </div>

              {/* Barra sutil de progreso */}
              <div className="w-48 h-2 bg-burgundy/40 rounded-full mx-auto overflow-hidden mt-2 border border-burgundy/50">
                <div
                  style={{
                    width: `${Math.round(normalized * 100)}%`,
                    transition: isDragging ? 'none' : 'width 0.35s ease',
                  }}
                  className="h-full bg-goldBuckle rounded-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-modal-pop space-y-3">
      <div className="relative bg-[#FFF9F0] border-2 border-burgundy rounded-2xl p-5 sm:p-7 shadow-sticker">
        <div className="flex items-center justify-between border-b-2 border-dashed border-burgundy/20 pb-3 mb-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-crimson">
            <MailOpen className="w-4 h-4" />
            <span>Carta abierta</span>
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-bold text-burgundy/70">
            <Sparkles className="w-3.5 h-3.5 text-starGold" />
            <span>Para vos</span>
          </span>
        </div>

        <p className="text-base sm:text-[17px] leading-relaxed font-semibold text-ink/90 whitespace-pre-line">
          {message}
        </p>

        <div className="mt-5 pt-3 border-t border-dashed border-burgundy/20 flex items-center justify-between">
          <span className="text-xs font-extrabold text-crimson flex items-center gap-1">
            <Heart className="w-3.5 h-3.5 fill-crimson" />
            <span>Con todo mi amor</span>
          </span>
          <button
            type="button"
            onClick={() => {
              setIsOpen(false);
              setProgress(0);
            }}
            className="text-xs font-extrabold text-burgundy/70 hover:text-burgundy underline"
          >
            Volver a cerrar sobre
          </button>
        </div>
      </div>
    </div>
  );
};
