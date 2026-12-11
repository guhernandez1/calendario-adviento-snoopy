import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { PartyPopper, Sparkles } from 'lucide-react';
import { getTimeUntilChristmas, CountdownRemaining } from '../utils/dateUtils';

export const CountdownWidget: React.FC = () => {
  const [remaining, setRemaining] = useState<CountdownRemaining>(() => getTimeUntilChristmas());
  const [celebrated, setCelebrated] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRemaining(getTimeUntilChristmas());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const handleCelebrate = () => {
    setCelebrated(true);
    confetti({
      particleCount: 85,
      spread: 75,
      origin: { y: 0.65 },
      colors: ['#D62828', '#5E0B0B', '#F7C5BE', '#F3E1B6'],
    });
  };

  const units = [
    { label: 'Días', value: remaining.days },
    { label: 'Horas', value: remaining.hours },
    { label: 'Min', value: remaining.minutes },
    { label: 'Seg', value: remaining.seconds },
  ];

  return (
    <div className="bg-crimson/5 border-2 border-burgundy/20 rounded-2xl p-4 sm:p-5 text-center">
      <div className="inline-flex items-center gap-1.5 bg-burgundy text-goldBuckle text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-3">
        <Sparkles className="w-3.5 h-3.5" />
        <span>Cuenta regresiva · Hora Argentina</span>
      </div>

      {remaining.isChristmas ? (
        <div className="py-3">
          <p className="font-display font-black text-3xl text-crimson">
            ¡SÍ! ¡YA ES NAVIDAD! 🎄✨
          </p>
          <p className="text-sm font-bold text-ink/80 mt-1">
            ¡Es hora de brindar y abrir el regalo del 24!
          </p>
        </div>
      ) : (
        <>
          <p className="font-display font-bold text-lg text-burgundy mb-3">
            Todavía falta un poquito para el 25/12 a las 00:00 hs:
          </p>
          <div className="grid grid-cols-4 gap-2 sm:gap-3 mb-4">
            {units.map((u) => (
              <div
                key={u.label}
                className="bg-surface border-2 border-burgundy/25 rounded-xl py-2.5 px-1 shadow-sm"
              >
                <div className="font-display font-black text-2xl sm:text-3xl text-crimson tabular-nums">
                  {String(u.value).padStart(2, '0')}
                </div>
                <div className="text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-burgundy/75">
                  {u.label}
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      <button
        type="button"
        onClick={handleCelebrate}
        className="sticker-btn bg-goldBuckle hover:bg-starGold/70 text-burgundy px-5 py-2.5 text-sm sm:text-base"
      >
        <PartyPopper className="w-4 h-4" />
        <span>{celebrated ? '¡Otro festejo navideño!' : '¡Ir entrando en modo Navidad!'}</span>
      </button>
    </div>
  );
};
