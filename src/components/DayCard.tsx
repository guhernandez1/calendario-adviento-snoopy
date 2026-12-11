import React from 'react';
import { Check, Lock, Sparkles, Star } from 'lucide-react';
import { AdventDay } from '../data/adventDays';
import { TilePattern, getTileNumberColor } from './TilePattern';

interface DayCardProps {
  item: AdventDay;
  isUnlocked: boolean;
  isOpened: boolean;
  isToday: boolean;
  isShaking: boolean;
  onClick: () => void;
}

export const DayCard: React.FC<DayCardProps> = ({
  item,
  isUnlocked,
  isOpened,
  isToday,
  isShaking,
  onClick,
}) => {
  const isFinale = item.day === 24;
  const isSpecial = Boolean(item.isSpecial);
  const numberColor = getTileNumberColor(item.day);

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Día ${item.day} de diciembre${isUnlocked ? (isOpened ? ', ya abierto' : ', disponible para abrir') : ', bloqueado'}`}
      className={[
        'group relative overflow-hidden text-left transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-starGold',
        isUnlocked
          ? 'cursor-pointer hover:-translate-y-1 hover:shadow-card active:translate-y-0'
          : 'cursor-not-allowed hover:brightness-95',
        isToday && !isOpened ? 'ring-4 ring-goldBuckle ring-offset-2 ring-offset-surface' : '',
        isShaking ? 'animate-shake' : '',
        isFinale
          ? 'col-span-2 sm:col-span-3 lg:col-span-4 min-h-[155px] sm:min-h-[175px] p-5 sm:p-6 flex items-center justify-between gap-4'
          : 'aspect-square p-3 flex flex-col justify-between',
      ].join(' ')}
    >
      {/* Fondo geométrico editorial */}
      <TilePattern day={item.day} />

      {/* Velo sutil si está bloqueado para reforzar jerarquía */}
      {!isUnlocked && (
        <div className="absolute inset-0 bg-ink/10 transition-opacity group-hover:bg-ink/20" />
      )}

      {/* Esquina superior: estado */}
      <div className="relative z-10 flex items-start justify-between w-full gap-1">
        {isSpecial && (
          <span className="inline-flex items-center gap-1 bg-goldBuckle text-burgundy font-body font-extrabold text-[10px] sm:text-[11px] uppercase tracking-wider px-2 py-0.5 rounded-sm shadow-sm">
            <Star className="w-2.5 h-2.5 fill-burgundy" />
            <span>{isFinale ? 'Gran Final' : 'Especial'}</span>
          </span>
        )}

        <div className="ml-auto">
          {!isUnlocked ? (
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-surface/85 text-burgundy shadow-sm">
              <Lock className="w-3.5 h-3.5" />
            </span>
          ) : isOpened ? (
            <span className="inline-flex items-center gap-1 bg-surface text-pine font-extrabold text-[10px] px-2 py-0.5 rounded-full shadow-sm">
              <Check className="w-3 h-3 stroke-[3]" />
              <span className="hidden sm:inline">Abierto</span>
            </span>
          ) : isToday ? (
            <span className="inline-flex items-center gap-1 bg-goldBuckle text-burgundy font-extrabold text-[10px] px-2 py-0.5 rounded-full shadow-sm animate-pulse">
              <Sparkles className="w-3 h-3" />
              <span>¡Hoy!</span>
            </span>
          ) : (
            <span className="inline-flex items-center bg-surface/95 text-crimson font-extrabold text-[10px] px-2 py-0.5 rounded-full shadow-sm">
              Abrir
            </span>
          )}
        </div>
      </div>

      {/* Centro: Número editorial gigante + Snoopy revelado si ya está abierto */}
      {!isFinale ? (
        <div className="relative z-10 flex-1 flex items-center justify-center">
          {isOpened ? (
            <div className="flex flex-col items-center justify-center gap-1">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-surface/95 p-1.5 shadow-card flex items-center justify-center border-2 border-burgundy/20">
                <img
                  src={item.stickerAsset}
                  alt={`Snoopy día ${item.day}`}
                  loading="lazy"
                  className="max-w-full max-h-full object-contain sticker-img"
                />
              </div>
              <span className="bg-surface/95 text-burgundy font-display font-bold text-xs px-2 py-0.5 rounded-full shadow-sm">
                Día {item.day}
              </span>
            </div>
          ) : (
            <span
              className={[
                'font-display font-black leading-none select-none transition-transform duration-200 group-hover:scale-105',
                'text-5xl sm:text-6xl',
                numberColor,
              ].join(' ')}
            >
              {item.day}
            </span>
          )}
        </div>
      ) : (
        /* Diseño especial para el casillero 24 que cruza todo el ancho */
        <div className="relative z-10 w-full flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 sm:gap-5">
            <span className="font-display font-black text-5xl sm:text-6xl text-surface drop-shadow-[0_2px_0_rgba(94,11,11,0.45)] leading-none">
              24
            </span>
            <div className="text-left">
              <p className="text-[11px] font-extrabold uppercase tracking-widest text-goldBuckle">
                Nochebuena · Gran Cierre
              </p>
              <h2 className="font-display font-bold text-xl sm:text-2xl text-surface leading-tight">
                {isOpened ? item.title : 'Gran Sorpresa de Navidad'}
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-blush mt-0.5">
                {isUnlocked
                  ? 'Tocá para abrir el último regalo del calendario'
                  : 'Se desbloquea el 24 de diciembre'}
              </p>
            </div>
          </div>

          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-surface/95 p-2 shadow-card flex items-center justify-center flex-shrink-0 border-2 border-goldBuckle">
            <img
              src={item.stickerAsset}
              alt="Snoopy Navidad 24 de diciembre"
              className={[
                'max-w-full max-h-full object-contain sticker-img transition-transform duration-200',
                isUnlocked ? 'group-hover:scale-105' : 'opacity-70 grayscale-[35%]',
              ].join(' ')}
            />
          </div>
        </div>
      )}

      {/* Pie sutil en casilleros normales */}
      {!isFinale && (
        <div className="relative z-10 w-full text-center">
          {isOpened ? (
            <span className="inline-block max-w-full truncate bg-surface/90 text-ink font-extrabold text-[10px] sm:text-[11px] px-2 py-0.5 rounded-sm">
              {item.title}
            </span>
          ) : (
            <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider text-transparent group-hover:text-surface/90 transition-colors">
              {isUnlocked ? 'Ver sorpresa →' : `${item.day} Dic`}
            </span>
          )}
        </div>
      )}
    </button>
  );
};
