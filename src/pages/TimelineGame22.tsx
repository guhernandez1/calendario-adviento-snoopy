import React, { useCallback, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import confetti from 'canvas-confetti';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Calendar,
  CheckCircle2,
  GripVertical,
  RotateCcw,
  Sparkles,
  Star,
  Trophy,
} from 'lucide-react';
import { TIMELINE_EVENTS, TimelineEvent } from '../data/timelineEvents';
import { STICKERS } from '../data/stickers';
import { isPreviewMode } from '../utils/dateUtils';
import { Snowfall } from '../components/Snowfall';

function shuffleNotInOrder(events: TimelineEvent[]): TimelineEvent[] {
  const copy = [...events];
  let attempts = 0;
  do {
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    attempts++;
  } while (copy.every((ev, idx) => ev.order === idx + 1) && attempts < 15);
  return copy;
}

export const TimelineGame22: React.FC = () => {
  const previewMode = useMemo(() => isPreviewMode(), []);
  const backPath = previewMode ? '/?preview=true' : '/';

  const [items, setItems] = useState<TimelineEvent[]>(() => shuffleNotInOrder(TIMELINE_EVENTS));
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const [validationResults, setValidationResults] = useState<boolean[] | null>(null);
  const [shakeTrigger, setShakeTrigger] = useState(0);
  const [isWon, setIsWon] = useState(false);

  const moveItem = useCallback(
    (fromIndex: number, toIndex: number) => {
      if (isWon || toIndex < 0 || toIndex >= items.length || fromIndex === toIndex) return;
      setItems((prev) => {
        const next = [...prev];
        const [moved] = next.splice(fromIndex, 1);
        next.splice(toIndex, 0, moved);
        return next;
      });
      setValidationResults(null);
    },
    [isWon, items.length]
  );

  const handleRestart = () => {
    setItems(shuffleNotInOrder(TIMELINE_EVENTS));
    setValidationResults(null);
    setIsWon(false);
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const handleDragStart = (index: number) => {
    if (isWon) return;
    setDraggedIndex(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (isWon || draggedIndex === null) return;
    if (dragOverIndex !== index) {
      setDragOverIndex(index);
    }
  };

  const handleDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();
    if (isWon || draggedIndex === null) return;
    moveItem(draggedIndex, dropIndex);
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const handleCheckOrder = () => {
    const results = items.map((item, idx) => item.order === idx + 1);
    setValidationResults(results);

    if (results.every(Boolean)) {
      setIsWon(true);
      confetti({
        particleCount: 110,
        spread: 85,
        origin: { y: 0.6 },
        colors: ['#C82828', '#2B6E44', '#E5A93C', '#FFFDF9'],
      });
      window.setTimeout(() => {
        confetti({
          particleCount: 65,
          angle: 60,
          spread: 55,
          origin: { x: 0.1, y: 0.65 },
          colors: ['#C82828', '#2B6E44', '#E5A93C'],
        });
        confetti({
          particleCount: 65,
          angle: 120,
          spread: 55,
          origin: { x: 0.9, y: 0.65 },
          colors: ['#C82828', '#2B6E44', '#E5A93C'],
        });
      }, 240);
    } else {
      setShakeTrigger((prev) => prev + 1);
    }
  };

  const hasError = validationResults !== null && !isWon;

  return (
    <div className="relative min-h-screen py-6 sm:py-10 px-4">
      <Snowfall />

      <div className="relative z-10 max-w-3xl mx-auto">
        {/* Barra superior */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <Link
            to={backPath}
            className="sticker-btn bg-surface hover:bg-blush/40 text-burgundy px-4 py-2 text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Volver al Calendario</span>
          </Link>

          <button
            type="button"
            onClick={handleRestart}
            className="sticker-btn bg-goldBuckle hover:bg-starGold/70 text-burgundy px-4 py-2 text-sm"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Mezclar de nuevo</span>
          </button>
        </div>

        {/* Encabezado */}
        <div className="text-center mb-6">
          <div className="flex flex-wrap items-center justify-center gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 bg-burgundy text-goldBuckle text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Sorpresa del 22 de Diciembre</span>
            </span>
            <span className="inline-flex items-center bg-goldBuckle text-burgundy border border-burgundy text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full">
              Nivel Intermedio
            </span>
          </div>

          <h1 className="font-display font-black text-3xl sm:text-4xl text-crimson">
            A ver qué tanto te acordás de nuestros planes
          </h1>

          <p className="text-sm sm:text-base font-bold text-ink/80 mt-2 max-w-xl mx-auto">
            Ordená estas 5 fotos en orden cronológico (del <strong>#1 más antiguo</strong> al{' '}
            <strong>#5 más reciente</strong>). Podés arrastrarlas o usar las flechas ↑ ↓.
          </p>
        </div>

        {/* Aviso simpático de Snoopy si hay error */}
        {hasError && (
          <div
            role="status"
            className="mb-5 bg-surface border-2 border-crimson rounded-2xl p-3.5 sm:p-4 shadow-sticker-sm flex items-center gap-3.5 animate-modal-pop"
          >
            <img
              src={STICKERS.duende}
              alt="Snoopy"
              className="w-12 h-14 object-contain flex-shrink-0 sticker-img"
            />
            <p className="font-body font-extrabold text-sm sm:text-base text-crimson">
              ¡Casi! Revisá las tarjetas en rojo e intentá de nuevo.
            </p>
          </div>
        )}

        {/* Lista ordenable de 5 recuerdos */}
        <div className="space-y-3.5">
          {items.map((item, idx) => {
            const isCorrectPos = validationResults ? validationResults[idx] : null;
            const isDragging = draggedIndex === idx;
            const isDragTarget = dragOverIndex === idx && draggedIndex !== idx;

            const cardBorderClass =
              isCorrectPos === true
                ? 'border-pine bg-[#F2FBF4] ring-2 ring-pine/35'
                : isCorrectPos === false
                  ? 'border-crimson bg-[#FFF3F3] ring-2 ring-crimson/35 animate-shake'
                  : isDragTarget
                    ? 'border-starGold ring-2 ring-starGold bg-goldBuckle/20'
                    : 'border-burgundy bg-surface';

            const positionHint =
              idx === 0 ? 'Más antiguo' : idx === items.length - 1 ? 'Más reciente' : '';

            return (
              <div
                key={`${item.id}-${isCorrectPos === false ? shakeTrigger : 'ok'}`}
                draggable={!isWon}
                onDragStart={() => handleDragStart(idx)}
                onDragOver={(e) => handleDragOver(e, idx)}
                onDrop={(e) => handleDrop(e, idx)}
                onDragEnd={handleDragEnd}
                className={[
                  'relative border-2 rounded-2xl p-3 sm:p-4 shadow-sticker transition-all duration-200 flex items-center gap-3 sm:gap-4',
                  cardBorderClass,
                  isDragging ? 'opacity-50 scale-[0.98]' : '',
                  !isWon ? 'cursor-grab active:cursor-grabbing' : '',
                ].join(' ')}
              >
                {/* Indicador de posición #1 a #5 */}
                <div className="flex flex-col items-center justify-center flex-shrink-0 w-12 sm:w-14 text-center">
                  <div className="hidden sm:flex items-center justify-center text-burgundy/40 mb-1">
                    <GripVertical className="w-4 h-4" />
                  </div>
                  <span
                    className={[
                      'w-9 h-9 sm:w-10 sm:h-10 rounded-xl border-2 border-burgundy font-display font-black text-lg flex items-center justify-center shadow-sticker-sm',
                      isCorrectPos === true
                        ? 'bg-pine text-surface'
                        : isCorrectPos === false
                          ? 'bg-crimson text-surface'
                          : 'bg-goldBuckle text-burgundy',
                    ].join(' ')}
                  >
                    #{idx + 1}
                  </span>
                  {positionHint && (
                    <span className="text-[9px] sm:text-[10px] font-extrabold uppercase tracking-tight text-burgundy/70 mt-1 leading-tight">
                      {positionHint}
                    </span>
                  )}
                </div>

                {/* Foto estilo Polaroid */}
                <div className="w-24 h-28 sm:w-28 sm:h-32 flex-shrink-0 bg-white border-2 border-burgundy/25 rounded-xl p-1.5 pb-3 shadow-sm flex items-center justify-center">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover rounded-md select-none pointer-events-none"
                  />
                </div>

                {/* Título, descripción y sello de fecha al ganar */}
                <div className="flex-1 min-w-0">
                  {isWon && (
                    <div className="inline-flex items-center gap-1 bg-goldBuckle text-burgundy border border-burgundy rounded-full px-2.5 py-0.5 text-[11px] font-extrabold mb-1 shadow-sm">
                      <Calendar className="w-3 h-3" />
                      <span>{item.dateLabel}</span>
                    </div>
                  )}

                  <h2 className="font-display font-bold text-base sm:text-lg text-burgundy leading-snug">
                    {item.title}
                  </h2>
                  <p className="text-xs sm:text-sm font-semibold text-ink/75 mt-0.5 line-clamp-2">
                    {item.description}
                  </p>
                </div>

                {/* Botones táctiles Subir / Bajar */}
                {!isWon ? (
                  <div className="flex flex-col gap-1.5 flex-shrink-0">
                    <button
                      type="button"
                      onClick={() => moveItem(idx, idx - 1)}
                      disabled={idx === 0}
                      aria-label={`Subir ${item.title}`}
                      className="w-9 h-9 rounded-xl border-2 border-burgundy bg-cream hover:bg-blush/50 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center shadow-sticker-sm active:translate-y-0.5 transition-all"
                    >
                      <ArrowUp className="w-4 h-4 text-burgundy stroke-[2.5]" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveItem(idx, idx + 1)}
                      disabled={idx === items.length - 1}
                      aria-label={`Bajar ${item.title}`}
                      className="w-9 h-9 rounded-xl border-2 border-burgundy bg-cream hover:bg-blush/50 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center shadow-sticker-sm active:translate-y-0.5 transition-all"
                    >
                      <ArrowDown className="w-4 h-4 text-burgundy stroke-[2.5]" />
                    </button>
                  </div>
                ) : (
                  <div className="flex-shrink-0 text-pine">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Botón Comprobar orden */}
        {!isWon && (
          <div className="mt-7 flex justify-center">
            <button
              type="button"
              onClick={handleCheckOrder}
              className="sticker-btn bg-crimson hover:bg-crimson-hover text-surface px-7 py-3.5 text-base sm:text-lg"
            >
              <Star className="w-5 h-5 fill-goldBuckle text-goldBuckle" />
              <span>Comprobar orden</span>
            </button>
          </div>
        )}

        {/* Tarjeta especial de recompensa al ganar */}
        {isWon && (
          <div className="mt-7 bg-gradient-to-br from-goldBuckle/65 to-surface border-2 border-burgundy rounded-3xl p-5 sm:p-6 shadow-sticker-lg animate-modal-pop">
            <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
              <img
                src={STICKERS.abrazoWoodstock}
                alt="Snoopy festejando"
                className="w-24 h-28 object-contain flex-shrink-0 sticker-img"
              />
              <div className="flex-1">
                <div className="inline-flex items-center gap-1.5 bg-goldBuckle text-burgundy text-xs font-extrabold px-3 py-0.5 rounded-full border border-burgundy mb-1.5">
                  <Trophy className="w-3.5 h-3.5" />
                  <span>¡Memoria 10/10!</span>
                </div>
                <h2 className="font-display font-black text-2xl sm:text-3xl text-crimson">
                  ¡Ordenaste toda nuestra historia! 🎉
                </h2>
                <p className="text-sm sm:text-base font-bold text-ink/85 mt-1">
                  Te acordás de cada plan y cada momento juntos. ¡Que recuerdos hermosos tenemos mi amor te amo muchooooo!
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                  <Link
                    to={backPath}
                    className="sticker-btn bg-crimson hover:bg-crimson-hover text-surface px-5 py-2.5 text-sm"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Volver al Calendario</span>
                  </Link>
                  <button
                    type="button"
                    onClick={handleRestart}
                    className="sticker-btn bg-mat hover:bg-blush/50 text-burgundy px-4 py-2.5 text-sm"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Jugar otra vez</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
