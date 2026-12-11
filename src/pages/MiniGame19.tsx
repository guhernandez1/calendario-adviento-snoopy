import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { ArrowLeft, RotateCcw, Sparkles, Trophy } from 'lucide-react';
import { MEMOTEST_ITEMS, STICKERS } from '../data/stickers';
import { isPreviewMode } from '../utils/dateUtils';
import { Snowfall } from '../components/Snowfall';

interface MemoryCard {
  uid: string;
  pairId: string;
  label: string;
  src: string;
}

function createShuffledDeck(): MemoryCard[] {
  const doubled: MemoryCard[] = MEMOTEST_ITEMS.flatMap((item) => [
    { uid: `${item.id}-a`, pairId: item.id, label: item.label, src: item.src },
    { uid: `${item.id}-b`, pairId: item.id, label: item.label, src: item.src },
  ]);

  for (let i = doubled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [doubled[i], doubled[j]] = [doubled[j], doubled[i]];
  }
  return doubled;
}

export const MiniGame19: React.FC = () => {
  const previewMode = useMemo(() => isPreviewMode(), []);
  const backPath = previewMode ? '/?preview=true' : '/';

  const [cards, setCards] = useState<MemoryCard[]>(() => createShuffledDeck());
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [matchedPairIds, setMatchedPairIds] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [isChecking, setIsChecking] = useState(false);

  const totalPairs = MEMOTEST_ITEMS.length;
  const isWon = matchedPairIds.length === totalPairs;

  useEffect(() => {
    if (!isWon) return;

    confetti({
      particleCount: 120,
      spread: 85,
      origin: { y: 0.55 },
      colors: ['#C82828', '#2B6E44', '#E5A93C', '#FFFDF9'],
    });
    const t = window.setTimeout(() => {
      confetti({
        particleCount: 70,
        angle: 60,
        spread: 60,
        origin: { x: 0.1, y: 0.65 },
        colors: ['#C82828', '#2B6E44', '#E5A93C'],
      });
      confetti({
        particleCount: 70,
        angle: 120,
        spread: 60,
        origin: { x: 0.9, y: 0.65 },
        colors: ['#C82828', '#2B6E44', '#E5A93C'],
      });
    }, 260);

    return () => window.clearTimeout(t);
  }, [isWon]);

  const handleRestart = useCallback(() => {
    setCards(createShuffledDeck());
    setFlippedIndices([]);
    setMatchedPairIds([]);
    setMoves(0);
    setIsChecking(false);
  }, []);

  const handleCardClick = (index: number) => {
    if (isChecking || isWon) return;
    const clicked = cards[index];
    if (flippedIndices.includes(index) || matchedPairIds.includes(clicked.pairId)) return;

    const nextFlipped = [...flippedIndices, index];
    setFlippedIndices(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      setIsChecking(true);

      const [firstIdx, secondIdx] = nextFlipped;
      const firstCard = cards[firstIdx];
      const secondCard = cards[secondIdx];

      if (firstCard.pairId === secondCard.pairId) {
        window.setTimeout(() => {
          setMatchedPairIds((prev) => [...prev, firstCard.pairId]);
          setFlippedIndices([]);
          setIsChecking(false);
        }, 380);
      } else {
        window.setTimeout(() => {
          setFlippedIndices([]);
          setIsChecking(false);
        }, 820);
      }
    }
  };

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

        {/* Título del minijuego */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-1.5 bg-burgundy text-goldBuckle text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Sorpresa del 19 de Diciembre</span>
          </div>

          <h1 className="font-display font-black text-3xl sm:text-4xl text-crimson">
            Memotest Navideño de Snoopy
          </h1>

          <p className="text-sm sm:text-base font-bold text-ink/80 mt-1.5">
            Encontrá las {totalPairs} parejas de stickers navideños para completar el desafío.
          </p>

          {/* Marcadores */}
          <div className="mt-4 flex items-center justify-center gap-3">
            <div className="bg-surface border-2 border-burgundy rounded-xl px-4 py-1.5 shadow-sticker-sm text-sm font-extrabold">
              Parejas:{' '}
              <span className="text-pine font-display text-base">
                {matchedPairIds.length} / {totalPairs}
              </span>
            </div>
            <div className="bg-surface border-2 border-burgundy rounded-xl px-4 py-1.5 shadow-sticker-sm text-sm font-extrabold">
              Movimientos:{' '}
              <span className="text-crimson font-display text-base">{moves}</span>
            </div>
          </div>
        </div>

        {/* Tarjeta de victoria */}
        {isWon && (
          <div className="mb-6 bg-gradient-to-br from-goldBuckle/60 to-surface border-2 border-burgundy rounded-3xl p-5 sm:p-6 shadow-sticker-lg text-center animate-modal-pop">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <img
                src={STICKERS.abrazoWoodstock}
                alt="Snoopy festejando"
                className="w-24 h-28 object-contain sticker-img"
              />
              <div className="text-center sm:text-left">
                <div className="inline-flex items-center gap-1.5 bg-goldBuckle text-burgundy text-xs font-extrabold px-3 py-0.5 rounded-full border border-burgundy mb-1.5">
                  <Trophy className="w-3.5 h-3.5" />
                  <span>¡Desafío Completado!</span>
                </div>
                <h2 className="font-display font-black text-2xl sm:text-3xl text-crimson">
                  ¡Ganaste el Memotest! 🎉
                </h2>
                <p className="text-sm sm:text-base font-bold text-ink/85 mt-1">
                  Encontraste todas las parejas en <strong>{moves} movimientos</strong>. ¡Qué genia! Te ganaste un abrazo gigante y un besote navideño.
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                  <Link
                    to={backPath}
                    className="sticker-btn bg-crimson hover:bg-crimson-hover text-surface px-5 py-2 text-sm"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Volver al Calendario</span>
                  </Link>
                  <button
                    type="button"
                    onClick={handleRestart}
                    className="sticker-btn bg-mat hover:bg-blush/50 text-burgundy px-4 py-2 text-sm"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Jugar otra vez</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tablero 4x4 */}
        <div className="grid grid-cols-4 gap-2.5 sm:gap-4">
          {cards.map((card, idx) => {
            const isMatched = matchedPairIds.includes(card.pairId);
            const isFlipped = isMatched || flippedIndices.includes(idx);

            return (
              <button
                key={card.uid}
                type="button"
                onClick={() => handleCardClick(idx)}
                disabled={isMatched || isChecking}
                aria-label={isFlipped ? card.label : `Carta oculta ${idx + 1}`}
                className="perspective-1000 aspect-square w-full focus:outline-none group"
              >
                <div
                  className={[
                    'relative w-full h-full transition-transform duration-500 transform-style-3d',
                    isFlipped ? 'rotate-y-180' : 'group-hover:-translate-y-0.5',
                  ].join(' ')}
                >
                  {/* Dorso de la carta */}
                  <div className="absolute inset-0 backface-hidden bg-crimson border-2 border-burgundy rounded-2xl shadow-card flex flex-col items-center justify-center p-2">
                    <div className="w-full h-full border-2 border-dashed border-blush/70 rounded-xl flex flex-col items-center justify-center">
                      <span className="text-2xl sm:text-3xl select-none">🎄</span>
                      <span className="font-display font-bold text-[10px] sm:text-xs text-surface tracking-wider mt-0.5">
                        SNOOPY
                      </span>
                    </div>
                  </div>

                  {/* Frente de la carta */}
                  <div
                    className={[
                      'absolute inset-0 backface-hidden rotate-y-180 border-2 rounded-2xl p-2 sm:p-3 flex items-center justify-center',
                      isMatched
                        ? 'bg-blush/35 border-crimson shadow-sm ring-2 ring-crimson/40'
                        : 'bg-surface border-burgundy shadow-card',
                    ].join(' ')}
                  >
                    <img
                      src={card.src}
                      alt={card.label}
                      className="max-w-full max-h-full object-contain sticker-img select-none"
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
