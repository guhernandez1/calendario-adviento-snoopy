import React from 'react';
import { STICKERS } from '../data/stickers';

interface HeaderBannerProps {
  openedCount: number;
  totalDays: number;
  previewMode: boolean;
}

export const HeaderBanner: React.FC<HeaderBannerProps> = ({
  openedCount,
  totalDays,
  previewMode,
}) => {
  return (
    <header className="pt-6 sm:pt-8 pb-5 sm:pb-7 px-4">
      <div className="max-w-4xl mx-auto">
        {previewMode && (
          <div className="flex justify-center mb-3">
            <span className="inline-flex items-center gap-1.5 bg-goldBuckle text-burgundy border-2 border-burgundy rounded-full px-3.5 py-0.5 text-xs font-extrabold tracking-wide shadow-sticker-sm">
              MODO PREVIEW ACTIVO · Todos los días desbloqueados
            </span>
          </div>
        )}

        <div className="bg-crimson border-2 border-burgundy rounded-2xl p-5 sm:p-7 shadow-poster flex flex-col md:flex-row items-center justify-between gap-5 relative overflow-hidden">
          {/* Detalle geométrico sutil de fondo */}
          <div
            aria-hidden="true"
            className="absolute -right-10 -top-10 w-44 h-44 rounded-full bg-burgundy/25 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute -left-8 -bottom-10 w-32 h-32 rounded-full bg-blush/15 pointer-events-none"
          />

          <div className="relative z-10 text-center md:text-left flex-1">
            <div className="inline-flex items-center gap-2 bg-burgundy text-goldBuckle text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.18em] px-3 py-1 rounded-sm mb-2.5">
              <span>12 al 24 de Diciembre</span>
              <span>•</span>
              <span>Edición Snoopy</span>
            </div>

            <h1 className="font-display font-black text-3xl sm:text-5xl text-surface tracking-tight leading-none drop-shadow-[0_2px_0_rgba(94,11,11,0.45)]">
              Calendario de Adviento
            </h1>

            <p className="mt-2.5 text-sm sm:text-base text-blush font-semibold max-w-lg mx-auto md:mx-0">
              Cada casillero guarda una sorpresita nueva hasta Navidad. Tocá el número del día para descubrir tu regalo.
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-center md:justify-start gap-2.5">
              <span className="inline-flex items-center gap-1.5 bg-surface text-burgundy font-extrabold text-xs sm:text-sm px-3.5 py-1 rounded-full shadow-sm">
                <span>🎁</span>
                <span>
                  {openedCount} de {totalDays} abiertos
                </span>
              </span>
            </div>
          </div>

          {/* Medallón blanco con Snoopy sobre su cucha */}
          <div className="relative z-10 flex-shrink-0">
            <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-surface border-2 border-burgundy p-2.5 shadow-sticker flex items-center justify-center animate-float">
              <img
                src={STICKERS.cuchaCorona}
                alt="Snoopy y Woodstock sobre la cucha navideña"
                className="w-full h-full object-contain sticker-img"
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
