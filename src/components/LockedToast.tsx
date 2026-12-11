import React from 'react';
import { X } from 'lucide-react';
import { STICKERS } from '../data/stickers';

interface LockedToastProps {
  day: number | null;
  onClose: () => void;
}

export const LockedToast: React.FC<LockedToastProps> = ({ day, onClose }) => {
  if (day === null) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 w-[92vw] max-w-md animate-modal-pop"
    >
      <div className="bg-surface border-2 border-burgundy rounded-2xl shadow-sticker-lg px-4 py-3 flex items-center gap-3.5">
        <img
          src={STICKERS.duende}
          alt="Snoopy duende"
          className="w-12 h-14 object-contain flex-shrink-0 sticker-img"
        />
        <div className="flex-1 min-w-0">
          <p className="font-display font-bold text-crimson text-base leading-snug">
            ¡Todavía no!
          </p>
          <p className="text-sm font-bold text-ink/90 leading-snug">
            Volvé el <span className="underline decoration-crimson decoration-2">{day} de diciembre</span> para abrir este regalo.
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar aviso"
          className="p-1.5 rounded-lg border border-burgundy/30 bg-mat/60 hover:bg-blush/50 transition-colors flex-shrink-0"
        >
          <X className="w-4 h-4 text-burgundy" />
        </button>
      </div>
    </div>
  );
};
