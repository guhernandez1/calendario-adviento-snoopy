import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles, X } from 'lucide-react';
import monoAcaiImg from '../assets/stickers/mono-acai.png';
import { christmasAudio } from '../utils/christmasAudio';

interface AcaiRewardModalProps {
  isOpen: boolean;
  audioEnabled: boolean;
  alreadyUnlocked: boolean;
  onClaim: () => void;
  onClose: () => void;
}

const REQUIRED_TAPS = 6;

const TAP_MESSAGES = [
  '¡Dale un toque para empezar a abrirla!',
  '¡Se mueve! Seguí tocando...',
  '¡Un poco más fuerte!',
  '¡El moño ya se está soltando!',
  '¡Ya casi se abre...!',
  '¡Último toque!! ✨',
];

export const AcaiRewardModal: React.FC<AcaiRewardModalProps> = ({
  isOpen,
  audioEnabled,
  alreadyUnlocked,
  onClaim,
  onClose,
}) => {
  const [taps, setTaps] = useState(0);
  const [isOpened, setIsOpened] = useState(alreadyUnlocked);
  const [shakeKey, setShakeKey] = useState(0);

  useEffect(() => {
    if (isOpen) {
      setTaps(alreadyUnlocked ? REQUIRED_TAPS : 0);
      setIsOpened(alreadyUnlocked);
    }
  }, [isOpen, alreadyUnlocked]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleBoxTap = () => {
    if (isOpened) return;
    christmasAudio.playJumpSound(audioEnabled);

    const nextTaps = taps + 1;
    setTaps(nextTaps);
    setShakeKey((k) => k + 1);

    if (nextTaps >= REQUIRED_TAPS) {
      setIsOpened(true);
      confetti({
        particleCount: 115,
        spread: 85,
        origin: { y: 0.58 },
        colors: ['#6B21A8', '#C82828', '#E5A93C', '#2B6E44', '#FFFDF9'],
      });
    }
  };

  if (!isOpened) {
    const lidLiftPx = taps * 4.5;
    const lidTiltDeg = taps * 2.2;
    const boxScale = 1 + taps * 0.035;
    const progressPct = Math.round((taps / REQUIRED_TAPS) * 100);

    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="acai-box-title"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1E1B18]/65 backdrop-blur-[2px]"
        onClick={onClose}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-md bg-[#FFFDF9] border-2 border-[#1E1B18] rounded-3xl shadow-[4px_4px_0px_#1E1B18] p-6 text-center animate-modal-pop"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="absolute top-3.5 right-3.5 w-8 h-8 flex items-center justify-center rounded-xl border-2 border-[#1E1B18] bg-[#FDF8EE] hover:bg-[#C82828] hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="inline-flex items-center gap-1.5 bg-[#E5A93C] text-[#1E1B18] font-display font-bold text-xs px-3 py-1 rounded-full border-2 border-[#1E1B18] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>¡Récord Superado!</span>
          </div>

          <h2
            id="acai-box-title"
            className="font-display font-bold text-xl sm:text-2xl text-[#C82828] leading-snug"
          >
            ¡Superaste mi récord! 🎉
          </h2>
          <p className="text-sm font-bold text-[#1E1B18]/80 mt-1">
            Tocá la caja varias veces para abrirla...
          </p>

          {/* Caja de regalo navideña gigante interactiva */}
          <div className="my-5 flex justify-center">
            <button
              key={shakeKey}
              type="button"
              onClick={handleBoxTap}
              aria-label={`Tocar caja de regalo (${taps} de ${REQUIRED_TAPS})`}
              style={{ transform: `scale(${boxScale})` }}
              className={[
                'relative w-44 h-44 flex items-center justify-center cursor-pointer focus:outline-none select-none transition-transform duration-150 active:scale-95',
                taps > 0 ? 'animate-shake' : '',
              ].join(' ')}
            >
              <svg viewBox="0 0 180 180" className="w-full h-full overflow-visible drop-shadow-[4px_4px_0px_#1E1B18]">
                {/* Chispitas al tocar */}
                {taps > 0 && (
                  <g fill="#E5A93C" stroke="#1E1B18" strokeWidth="1.2">
                    <circle cx="22" cy="40" r={2.5 + taps * 0.4} />
                    <circle cx="158" cy="44" r={2.5 + taps * 0.4} />
                    <circle cx="30" cy="136" r={2 + taps * 0.3} fill="#6B21A8" />
                    <circle cx="154" cy="130" r={2 + taps * 0.3} fill="#2B6E44" />
                  </g>
                )}

                {/* Base de la caja */}
                <rect
                  x="28"
                  y="68"
                  width="124"
                  height="92"
                  rx="10"
                  fill="#C82828"
                  stroke="#1E1B18"
                  strokeWidth="3.5"
                />
                {/* Cinta vertical dorada */}
                <rect
                  x="78"
                  y="68"
                  width="24"
                  height="92"
                  fill="#E5A93C"
                  stroke="#1E1B18"
                  strokeWidth="3"
                />

                {/* Tapa que se levanta progresivamente en cada toque */}
                <g
                  style={{
                    transform: `translateY(${-lidLiftPx}px) rotate(${-lidTiltDeg}deg)`,
                    transformOrigin: '90px 55px',
                    transition: 'transform 0.2s cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                >
                  {/* Tapa roja */}
                  <rect
                    x="20"
                    y="44"
                    width="140"
                    height="30"
                    rx="8"
                    fill="#D93232"
                    stroke="#1E1B18"
                    strokeWidth="3.5"
                  />
                  {/* Cinta horizontal de la tapa */}
                  <rect
                    x="76"
                    y="44"
                    width="28"
                    height="30"
                    fill="#E5A93C"
                    stroke="#1E1B18"
                    strokeWidth="3"
                  />
                  {/* Moño dorado */}
                  <path
                    d="M90 44 C70 22, 46 28, 56 44 C64 46, 80 46, 90 44 Z"
                    fill="#E5A93C"
                    stroke="#1E1B18"
                    strokeWidth="3"
                  />
                  <path
                    d="M90 44 C110 22, 134 28, 124 44 C116 46, 100 46, 90 44 Z"
                    fill="#E5A93C"
                    stroke="#1E1B18"
                    strokeWidth="3"
                  />
                  <circle
                    cx="90"
                    cy="43"
                    r="8"
                    fill="#F3E1B6"
                    stroke="#1E1B18"
                    strokeWidth="3"
                  />
                </g>
              </svg>
            </button>
          </div>

          <p className="font-display font-bold text-sm text-[#2B6E44]">
            {TAP_MESSAGES[Math.min(taps, TAP_MESSAGES.length - 1)]}
          </p>

          {/* Barra de progreso de apertura */}
          <div className="mt-2.5 w-48 h-2.5 bg-[#FDF8EE] border-2 border-[#1E1B18] rounded-full mx-auto overflow-hidden">
            <div
              style={{ width: `${progressPct}%` }}
              className="h-full bg-[#6B21A8] transition-all duration-200"
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="acai-reward-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1E1B18]/65 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md bg-[#FFFDF9] border-2 border-[#6B21A8] ring-4 ring-[#E5A93C] rounded-3xl shadow-[4px_4px_0px_#1E1B18] p-6 text-center animate-modal-pop"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar"
          className="absolute top-3.5 right-3.5 w-8 h-8 flex items-center justify-center rounded-xl border-2 border-[#1E1B18] bg-[#FDF8EE] hover:bg-[#C82828] hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="inline-flex items-center gap-1.5 bg-[#E5A93C] text-[#1E1B18] font-display font-bold text-xs px-3.5 py-1 rounded-full border-2 border-[#1E1B18] shadow-[2px_2px_0px_#1E1B18] mb-3">
          <span>🏆 ¡NUEVO RÉCORD DESBLOQUEADO! 🏆</span>
        </div>

        <div className="my-1 flex justify-center">
          <img
            src={monoAcaiImg}
            alt="Monitos navideños compartiendo un bowl de açaí"
            className="w-52 sm:w-56 h-auto object-contain sticker-img select-none pointer-events-none"
          />
        </div>

        <h2
          id="acai-reward-title"
          className="font-display font-black text-2xl sm:text-[28px] text-[#6B21A8] mt-1 leading-tight"
        >
          ¡Vale por un Açaí! 🥣🍇
        </h2>

        <div className="mt-3 bg-[#FDF8EE] border-2 border-dashed border-[#6B21A8]/55 rounded-2xl p-3.5">
          <p className="text-sm sm:text-base font-bold text-[#1E1B18] leading-relaxed">
            Te lo ganaste por superar mi récord en el juego del monito. Cuando quieras vamos por un açaí bien cargado juntos ❤️
          </p>
        </div>

        <button
          type="button"
          onClick={onClaim}
          className="mt-5 inline-flex items-center justify-center gap-2 bg-[#6B21A8] hover:bg-[#581C87] text-[#FFFDF9] font-display font-bold text-base px-6 py-3 rounded-xl border-2 border-[#1E1B18] shadow-[3px_3px_0px_#1E1B18] hover:-translate-y-0.5 active:translate-y-0.5 transition-all"
        >
          <span>¡Reclamar mi Açaí! 😋</span>
        </button>
      </div>
    </div>
  );
};
