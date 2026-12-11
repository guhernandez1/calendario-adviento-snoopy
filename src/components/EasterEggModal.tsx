import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { STICKERS } from '../data/stickers';

interface EasterEggModalProps {
  day: number | null;
  onClose: () => void;
}

export const EasterEggModal: React.FC<EasterEggModalProps> = ({ day, onClose }) => {
  useEffect(() => {
    if (day === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [day, onClose]);

  if (day === null) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="easter-egg-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-burgundy/60 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md bg-surface border-2 border-burgundy rounded-3xl shadow-poster p-6 text-center animate-modal-pop"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar"
          className="absolute top-3.5 right-3.5 w-8 h-8 flex items-center justify-center rounded-xl border border-burgundy/30 bg-mat/60 hover:bg-crimson hover:text-surface transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex justify-center my-2">
          <div className="w-28 h-28 rounded-2xl bg-blush/35 border-2 border-burgundy/25 p-2 flex items-center justify-center">
            <img
              src={STICKERS.campana}
              alt="Snoopy serio"
              className="w-full h-full object-contain sticker-img animate-easter-spin"
            />
          </div>
        </div>

        <h2
          id="easter-egg-title"
          className="font-display font-black text-2xl text-crimson mt-3"
        >
          Basta de ansiedad!!!!!!
        </h2>

        <p className="text-sm sm:text-base font-bold text-ink/85 mt-2 leading-relaxed">
          Ni Papá Noel ni Snoopy te van a adelantar este regalo, esperá como una persona normal y volvé el{' '}
          <span className="text-burgundy underline decoration-crimson decoration-2">
            {day} de diciembre
          </span>{' '}
          🎄🐾
        </p>

        <button
          type="button"
          onClick={onClose}
          className="sticker-btn bg-crimson hover:bg-crimson-hover text-surface px-5 py-2.5 text-sm mt-5"
        >
          Calmate
        </button>
      </div>
    </div>
  );
};
