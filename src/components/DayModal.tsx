import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ExternalLink,
  Film,
  Gamepad2,
  Gift,
  Image as ImageIcon,
  Music,
  Sparkles,
  Ticket,
  X,
} from 'lucide-react';
import { AdventDay } from '../data/adventDays';
import { CountdownWidget } from './CountdownWidget';
import { LoveLetterEnvelope } from './LoveLetterEnvelope';
import { ScratchCard } from './ScratchCard';
import { TimeCapsule20Modal } from './TimeCapsule20Modal';

interface DayModalProps {
  dayItem: AdventDay | null;
  previewMode: boolean;
  onClose: () => void;
}

export const DayModal: React.FC<DayModalProps> = ({ dayItem, previewMode, onClose }) => {
  const navigate = useNavigate();

  useEffect(() => {
    if (!dayItem) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [dayItem, onClose]);

  if (!dayItem) return null;

  const handleGoToMinigame = () => {
    const target = dayItem.externalLink || '/juego-19';
    onClose();
    navigate(previewMode ? `${target}?preview=true` : target);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="day-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-burgundy/55 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={[
          'relative w-full max-w-xl max-h-[90vh] overflow-y-auto bg-surface border-2 border-burgundy rounded-3xl shadow-poster p-5 sm:p-7 animate-modal-pop',
          dayItem.isSpecial ? 'ring-4 ring-goldBuckle' : '',
        ].join(' ')}
      >
        {/* Botón cerrar */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar sorpresa"
          className="absolute top-4 right-4 z-10 w-9 h-9 flex items-center justify-center rounded-xl border border-burgundy/30 bg-mat/60 hover:bg-crimson hover:text-surface transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Encabezado */}
        <div className="flex items-center gap-4 pr-10 mb-5">
          <div className="w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 bg-blush/35 border-2 border-burgundy/20 rounded-2xl p-2 flex items-center justify-center">
            <img
              src={dayItem.stickerAsset}
              alt={`Snoopy día ${dayItem.day}`}
              className="w-full h-full object-contain sticker-img"
            />
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5 mb-1">
              <span
                className={[
                  'inline-flex items-center gap-1 font-extrabold text-xs px-2.5 py-0.5 rounded-full',
                  dayItem.isSpecial
                    ? 'bg-goldBuckle text-burgundy'
                    : 'bg-crimson text-surface',
                ].join(' ')}
              >
                <Sparkles className="w-3 h-3" />
                <span>{dayItem.day} de Diciembre</span>
              </span>

              {dayItem.badgeLabel && (
                <span className="inline-flex items-center bg-burgundy text-surface font-bold text-xs px-2.5 py-0.5 rounded-full">
                  {dayItem.badgeLabel}
                </span>
              )}
            </div>

            <h2
              id="day-modal-title"
              className="font-display font-black text-2xl sm:text-3xl text-burgundy leading-tight"
            >
              {dayItem.title}
            </h2>
          </div>
        </div>

        {/* Contenido específico */}
        <div className="space-y-4">
          {dayItem.type === 'photo-letter' && (
            <div className="bg-mat/50 border border-burgundy/20 rounded-2xl p-3">
              {dayItem.mediaUrl ? (
                dayItem.isScratchCard ? (
                  <div className="bg-surface border border-burgundy/15 rounded-xl p-2">
                    <ScratchCard
                      imageSrc={dayItem.mediaUrl}
                      alt={dayItem.title}
                      caption={dayItem.mediaCaption}
                    />
                  </div>
                ) : (
                  <div className="bg-surface border border-burgundy/15 rounded-xl p-2 pb-3">
                    <img
                      src={dayItem.mediaUrl}
                      alt={dayItem.title}
                      className="w-full max-h-[380px] object-contain rounded-lg bg-ink/5 mx-auto"
                    />
                    {dayItem.mediaCaption && (
                      <p className="text-center font-display text-sm font-bold text-burgundy mt-2.5">
                        ♥ {dayItem.mediaCaption} ♥
                      </p>
                    )}
                  </div>
                )
              ) : (
                <div className="border-2 border-dashed border-burgundy/30 rounded-xl py-10 px-4 text-center bg-surface">
                  <ImageIcon className="w-10 h-10 text-crimson mx-auto mb-2" />
                  <p className="font-display font-bold text-burgundy">Espacio para tu foto tierna</p>
                  {dayItem.mediaCaption && (
                    <p className="text-xs font-semibold text-ink/65 mt-1">{dayItem.mediaCaption}</p>
                  )}
                </div>
              )}
            </div>
          )}

          {dayItem.type === 'voucher' && dayItem.voucherLabel && (
            <div className="space-y-3">
              {dayItem.mediaUrl && (
                <div className="bg-mat/50 border border-burgundy/20 rounded-2xl p-2.5">
                  <img
                    src={dayItem.mediaUrl}
                    alt={dayItem.title}
                    className="w-full max-h-[340px] object-contain rounded-xl mx-auto"
                  />
                </div>
              )}
              <div className="relative bg-blush/35 border-2 border-dashed border-crimson rounded-2xl p-5 text-center">
                <div className="inline-flex items-center gap-1.5 bg-crimson text-surface text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-2.5">
                  <Ticket className="w-3.5 h-3.5" />
                  <span>Cupón Oficial Canjeable</span>
                </div>
                <p className="font-display font-bold text-lg sm:text-xl text-burgundy leading-snug">
                  {dayItem.voucherLabel}
                </p>
                <p className="text-xs font-extrabold uppercase tracking-widest text-burgundy/60 mt-3">
                  Sin fecha de vencimiento · Válido con muchos abrazos
                </p>
              </div>
            </div>
          )}

          {dayItem.type === 'clue-gift' && (
            <div className="space-y-3">
              {dayItem.mediaUrl ? (
                <div className="bg-mat/50 border border-burgundy/20 rounded-2xl p-2.5">
                  <img
                    src={dayItem.mediaUrl}
                    alt={dayItem.title}
                    className="w-full max-h-[320px] object-contain rounded-xl mx-auto"
                  />
                </div>
              ) : (
                dayItem.mediaCaption && (
                  <div className="bg-mat/50 border-2 border-dashed border-burgundy/30 rounded-2xl p-5 text-center">
                    <ImageIcon className="w-8 h-8 text-crimson mx-auto mb-1.5" />
                    <p className="text-xs font-bold text-ink/70">{dayItem.mediaCaption}</p>
                  </div>
                )
              )}

              {dayItem.voucherLabel && (
                <div
                  className={[
                    'border-2 border-burgundy/25 rounded-2xl p-4 sm:p-5',
                    dayItem.isSpecial
                      ? 'bg-gradient-to-br from-goldBuckle/70 to-blush/40'
                      : 'bg-blush/25',
                  ].join(' ')}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={[
                        'w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0',
                        dayItem.isSpecial ? 'bg-crimson text-surface' : 'bg-burgundy text-goldBuckle',
                      ].join(' ')}
                    >
                      <Gift className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-extrabold text-xs uppercase tracking-wider text-burgundy/70">
                        {dayItem.isSpecial ? 'Sorpresa Dorada' : 'Pista / Vale del Día'}
                      </p>
                      <p className="font-display font-bold text-base sm:text-lg text-burgundy leading-snug mt-0.5">
                        {dayItem.voucherLabel}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {dayItem.type === 'video' && (
            <div className="bg-mat/50 border border-burgundy/20 rounded-2xl p-3">
              {dayItem.mediaUrl ? (
                <video
                  src={dayItem.mediaUrl}
                  controls
                  playsInline
                  className="w-full rounded-xl border border-burgundy/30 bg-ink max-h-[340px]"
                />
              ) : (
                <div className="border-2 border-dashed border-burgundy/30 rounded-xl py-10 px-4 text-center bg-surface">
                  <div className="w-12 h-12 rounded-2xl bg-crimson/10 flex items-center justify-center mx-auto mb-2.5">
                    <Film className="w-6 h-6 text-crimson" />
                  </div>
                  <p className="font-display font-bold text-burgundy">Reproductor listo para tu video</p>
                  {dayItem.mediaCaption && (
                    <p className="text-xs font-semibold text-ink/65 mt-1">{dayItem.mediaCaption}</p>
                  )}
                </div>
              )}
            </div>
          )}

          {dayItem.type === 'minigame-link' && (
            <div className="bg-blush/30 border-2 border-burgundy/20 rounded-2xl p-5 text-center space-y-3">
              <div className="inline-flex items-center gap-1.5 bg-burgundy text-goldBuckle text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full">
                <Gamepad2 className="w-3.5 h-3.5" />
                <span>
                  {dayItem.externalLink?.includes('/historia')
                    ? 'Línea de Tiempo · 5 Recuerdos'
                    : dayItem.day === 23
                      ? 'Víspera Navideña · Countdown & Runner'
                      : 'Minijuego Especial · 4x4 Cartas'}
                </span>
              </div>
              {dayItem.voucherLabel && (
                <p className="font-display font-bold text-base sm:text-lg text-burgundy">
                  {dayItem.voucherLabel}
                </p>
              )}
              <button
                type="button"
                onClick={handleGoToMinigame}
                className="sticker-btn bg-crimson hover:bg-crimson-hover text-surface px-6 py-3 text-base w-full sm:w-auto"
              >
                <Gamepad2 className="w-5 h-5" />
                <span>{dayItem.buttonLabel || '¡Jugar al Memotest de Snoopy!'}</span>
              </button>
            </div>
          )}

          {dayItem.type === 'song-link' && (
            <div className="bg-blush/25 border-2 border-burgundy/20 rounded-2xl p-5">
              <div className="flex flex-col sm:flex-row items-center gap-4">
                {dayItem.mediaUrl && (
                  <img
                    src={dayItem.mediaUrl}
                    alt={dayItem.songTitle || 'Portada de la canción'}
                    className="w-36 sm:w-32 rounded-xl border border-burgundy/30 shadow-card object-cover flex-shrink-0"
                  />
                )}
                <div
                  className={[
                    'flex-1 space-y-2.5',
                    dayItem.mediaUrl ? 'text-center sm:text-left' : 'text-center',
                  ].join(' ')}
                >
                  <div className="inline-flex items-center gap-1.5 bg-burgundy text-goldBuckle text-xs font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                    <Music className="w-3.5 h-3.5" />
                    <span>Canción Sorpresa del Día</span>
                  </div>
                  {(dayItem.songTitle || dayItem.songArtist) && (
                    <div>
                      {dayItem.songTitle && (
                        <h3 className="font-display font-bold text-xl text-burgundy leading-tight">
                          {dayItem.songTitle}
                        </h3>
                      )}
                      {dayItem.songArtist && (
                        <p className="text-sm font-extrabold text-crimson">{dayItem.songArtist}</p>
                      )}
                    </div>
                  )}
                  {!dayItem.songTitle && !dayItem.songArtist && (
                    <p className="font-display font-bold text-lg text-burgundy">
                      ¡Tocá el link para descubrir cuál es la canción! 🎶
                    </p>
                  )}
                  {dayItem.externalLink && (
                    <a
                      href={dayItem.externalLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sticker-btn bg-[#1DB954] hover:bg-[#19a64b] text-ink px-5 py-2.5 text-sm w-full sm:w-auto"
                    >
                      <Music className="w-4 h-4" />
                      <span>Escuchar en Spotify</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          )}

          {dayItem.type === 'love-letter' && (
            <LoveLetterEnvelope message={dayItem.message} />
          )}

          {dayItem.type === 'time-capsule' && <TimeCapsule20Modal />}

          {dayItem.type === 'countdown' && <CountdownWidget />}

          {dayItem.type !== 'love-letter' && dayItem.message.trim() && (
            <div className="bg-cream border border-burgundy/15 rounded-2xl p-4 sm:p-5">
              <p className="text-base sm:text-[17px] leading-relaxed font-semibold text-ink/90 whitespace-pre-line">
                {dayItem.message}
              </p>
            </div>
          )}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="sticker-btn bg-mat hover:bg-blush/50 text-burgundy px-5 py-2 text-sm"
          >
            Volver al Calendario
          </button>
        </div>
      </div>
    </div>
  );
};
