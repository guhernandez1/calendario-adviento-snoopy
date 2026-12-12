import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import meriendaImg from '../assets/media/merienda-snoopy-mono.jpg';

interface TreeEasterEggModalProps {
  isOpen: boolean;
  onClaim: () => void;
  onClose: () => void;
}

const HollyCorner: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 48 48"
    aria-hidden="true"
    className={`w-9 h-9 pointer-events-none select-none ${className}`}
  >
    <path
      d="M8 38 C10 24, 18 16, 30 14 C26 24, 20 32, 8 38 Z"
      fill="#2B6E44"
      stroke="#1E1B18"
      strokeWidth="1.6"
    />
    <path
      d="M12 40 C22 38, 32 34, 40 24 C30 22, 20 26, 12 40 Z"
      fill="#388754"
      stroke="#1E1B18"
      strokeWidth="1.6"
    />
    <circle cx="14" cy="34" r="3.6" fill="#C82828" stroke="#1E1B18" strokeWidth="1.3" />
    <circle cx="20" cy="37" r="3.4" fill="#C82828" stroke="#1E1B18" strokeWidth="1.3" />
    <circle cx="18" cy="30" r="3.2" fill="#D93B3B" stroke="#1E1B18" strokeWidth="1.3" />
  </svg>
);

export const TreeEasterEggModal: React.FC<TreeEasterEggModalProps> = ({
  isOpen,
  onClaim,
  onClose,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="tree-easter-egg-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1E1B18]/55 backdrop-blur-[2px]"
      onClick={onClose}
    >
      {/* Tarjeta postal vintage inclinada levemente como en la referencia */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[390px] bg-[#FCF6E8] rounded-2xl p-2 shadow-[0_18px_42px_rgba(30,27,24,0.38)] -rotate-1 animate-modal-pop"
      >
        {/* Borde exterior rojo */}
        <div className="border-[2.5px] border-[#C82828] rounded-xl p-1">
          {/* Borde interior verde pino */}
          <div className="relative border-[2px] border-[#2B6E44] rounded-lg px-5 pt-5 pb-6 text-center overflow-hidden">
            {/* Botón cerrar discreto */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar"
              className="absolute top-2.5 right-2.5 z-20 w-7 h-7 flex items-center justify-center rounded-full bg-[#FCF6E8]/90 border border-[#1E1B18]/30 text-[#1E1B18]/70 hover:bg-[#C82828] hover:text-white transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>

            {/* Encabezado superior con estrellitas */}
            <div className="flex items-center justify-center gap-1.5 text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.12em] text-[#2B2118]">
              <span className="text-[#E5A93C] text-sm">✦</span>
              <span>¡ENCONTRASTE EL EASTER EGG!</span>
              <span className="text-[#E5A93C] text-sm">✦</span>
            </div>

            {/* Ilustración Snoopy + Monito brindando (mix-blend-multiply funde el crema al papel) */}
            <div className="mt-1 mb-1 flex justify-center">
              <img
                src={meriendaImg}
                alt="Snoopy y monito con gorro de Papá Noel brindando una merienda"
                className="w-60 sm:w-64 h-48 sm:h-52 object-cover object-center mix-blend-multiply select-none pointer-events-none"
              />
            </div>

            {/* Título principal */}
            <h2
              id="tree-easter-egg-title"
              className="font-body font-extrabold text-[22px] sm:text-2xl text-[#1E1B18] leading-tight px-1"
            >
              ¡Ganaste una invitación
              <br />a una merienda!
            </h2>

            {/* Separador café + torta */}
            <div className="my-2 text-lg leading-none select-none" aria-hidden="true">
              ☕ 🍰
            </div>

            {/* Vale */}
            <p className="text-sm sm:text-[15px] font-bold text-[#2B2118]/90 leading-snug">
              Vale por: Una merienda juntos
              <br />
              en donde quieras ❤️
            </p>
            <p className="text-xs sm:text-[13px] font-bold text-[#2B2118]/70 mt-1.5">
              (¡Valió la pena buscar bien!)
            </p>

            {/* Botón principal rojo estilo sticker */}
            <button
              type="button"
              onClick={onClaim}
              className="mt-4 inline-flex items-center justify-center gap-2 bg-[#C82828] hover:bg-[#A61C1C] text-[#FFFDF9] font-body font-extrabold text-sm sm:text-[15px] px-6 py-2.5 rounded-xl border-2 border-[#1E1B18] shadow-[3px_3px_0px_#1E1B18] hover:-translate-y-0.5 active:translate-y-0.5 transition-all"
            >
              <span>Reclamar Meriendita 🥐</span>
            </button>

            {/* Hojas de muérdago en las esquinas inferiores */}
            <HollyCorner className="absolute bottom-1 left-1" />
            <HollyCorner className="absolute bottom-1 right-1 -scale-x-100" />
          </div>
        </div>
      </div>
    </div>
  );
};
