import React, { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import grumpyMonkey from '../assets/stickers/grumpy-santa-monkey.png';

interface BurstParticle {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  symbol: string;
  color: string;
}

const RAPID_WINDOW_MS = 4000;
const TRIGGER_CLICKS = 7;

function playThudSound() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.16);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.19);
    window.setTimeout(() => {
      void ctx.close();
    }, 300);
  } catch {
    // Ignorar si el navegador bloquea el audio
  }
}

export const SnowTriggerButton: React.FC = () => {
  const [particles, setParticles] = useState<BurstParticle[]>([]);
  const [snowLevel, setSnowLevel] = useState(0); // 0..6
  const [easterPhase, setEasterPhase] = useState<'idle' | 'throwing' | 'splatted' | 'fading'>('idle');

  const clickTimestampsRef = useRef<number[]>([]);
  const particleIdRef = useRef(0);
  const snowFadeTimerRef = useRef<number | null>(null);
  const particleCleanTimerRef = useRef<number | null>(null);
  const eggTimersRef = useRef<number[]>([]);

  const clearEggTimers = () => {
    eggTimersRef.current.forEach((id) => window.clearTimeout(id));
    eggTimersRef.current = [];
  };

  useEffect(() => {
    return () => {
      if (snowFadeTimerRef.current) window.clearTimeout(snowFadeTimerRef.current);
      if (particleCleanTimerRef.current) window.clearTimeout(particleCleanTimerRef.current);
      clearEggTimers();
    };
  }, []);

  const triggerCoalEasterEgg = () => {
    clearEggTimers();
    clickTimestampsRef.current = [];

    // Frenar la nieve y la pirotecnia inmediatamente
    confetti.reset();
    setParticles([]);
    setSnowLevel(0);
    setEasterPhase('throwing');

    const impactTimer = window.setTimeout(() => {
      setEasterPhase('splatted');
      playThudSound();
      document.body.classList.add('animate-shake');
      const unshakeTimer = window.setTimeout(() => {
        document.body.classList.remove('animate-shake');
      }, 480);
      eggTimersRef.current.push(unshakeTimer);
    }, 450);

    const fadeTimer = window.setTimeout(() => {
      setEasterPhase('fading');
    }, 3700);

    const resetTimer = window.setTimeout(() => {
      setEasterPhase('idle');
    }, 4450);

    eggTimersRef.current.push(impactTimer, fadeTimer, resetTimer);
  };

  const handleClick = () => {
    if (easterPhase !== 'idle') return;

    const now = Date.now();
    const recent = clickTimestampsRef.current.filter((t) => now - t <= RAPID_WINDOW_MS);
    recent.push(now);
    clickTimestampsRef.current = recent;

    if (recent.length >= TRIGGER_CLICKS) {
      triggerCoalEasterEgg();
      return;
    }

    // Intensidad creciente según clics seguidos (1..6)
    const intensity = recent.length;
    setSnowLevel((prev) => Math.min(6, Math.max(prev + 1, intensity)));

    // Pirotecnia navideña (fuegos artificiales desde abajo/costados)
    const fireworkColors = ['#C82828', '#2B6E44', '#E5A93C', '#FFFDF9'];
    confetti({
      particleCount: 28 + intensity * 10,
      angle: 75 + Math.random() * 30,
      spread: 65 + intensity * 6,
      startVelocity: 42 + intensity * 4,
      origin: { x: 0.25 + Math.random() * 0.5, y: 0.92 },
      colors: fireworkColors,
      zIndex: 49,
    });
    if (intensity >= 3) {
      confetti({
        particleCount: 22 + intensity * 6,
        spread: 90,
        startVelocity: 36,
        origin: { x: Math.random() < 0.5 ? 0.18 : 0.82, y: 0.45 },
        colors: fireworkColors,
        zIndex: 49,
      });
    }

    const count = 14 + intensity * 4;
    const newParticles: BurstParticle[] = Array.from({ length: count }).map(() => {
      particleIdRef.current += 1;
      const isSparkle = Math.random() < 0.35;
      return {
        id: particleIdRef.current,
        left: Math.random() * 96 + 2,
        size: isSparkle ? 14 + Math.random() * 12 : 18 + Math.random() * 18,
        duration: 2.2 + Math.random() * 1.8,
        delay: Math.random() * 0.45,
        drift: (Math.random() - 0.5) * 90,
        symbol: isSparkle ? '✦' : '❄️',
        color: isSparkle ? '#E5A93C' : '#FFFDF9',
      };
    });

    setParticles((prev) => [...prev.slice(-70), ...newParticles]);

    if (snowFadeTimerRef.current) window.clearTimeout(snowFadeTimerRef.current);
    snowFadeTimerRef.current = window.setTimeout(() => {
      setSnowLevel(0);
    }, 4200);

    if (particleCleanTimerRef.current) window.clearTimeout(particleCleanTimerRef.current);
    particleCleanTimerRef.current = window.setTimeout(() => {
      setParticles([]);
    }, 4800);
  };

  const snowHeightPx = snowLevel > 0 ? 26 + snowLevel * 10 : 0;

  return (
    <>
      {/* Botón flotante festivo discreto en el borde derecho */}
      <button
        type="button"
        onClick={handleClick}
        aria-label="Lanzar nieve navideña"
        title="¡Un poquito de nieve!"
        className="fixed right-3 sm:right-4 bottom-20 z-40 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#FFFDF9] border-2 border-[#1E1B18] shadow-[3px_3px_0px_#1E1B18] flex items-center justify-center text-xl hover:-translate-y-0.5 hover:bg-[#FDF8EE] active:translate-y-0.5 active:shadow-none transition-all select-none"
      >
        <span aria-hidden="true">❄️</span>
      </button>

      {/* Capa de ráfaga de nieve + acumulación inferior */}
      {(particles.length > 0 || snowLevel > 0) && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
        >
          {particles.map((p) => (
            <span
              key={p.id}
              className="fixed top-[-8vh] animate-burst-fall select-none drop-shadow-[0_1px_1px_rgba(30,27,24,0.45)]"
              style={
                {
                  left: `${p.left}%`,
                  fontSize: `${p.size}px`,
                  color: p.color,
                  animationDuration: `${p.duration}s`,
                  animationDelay: `${p.delay}s`,
                  '--drift': `${p.drift}px`,
                } as React.CSSProperties
              }
            >
              {p.symbol}
            </span>
          ))}

          {/* Capita de nieve ilustrada acumulándose en el borde inferior */}
          <div
            style={{
              height: `${snowHeightPx}px`,
              opacity: snowLevel > 0 ? 1 : 0,
            }}
            className="fixed inset-x-0 bottom-0 transition-all duration-700 ease-out"
          >
            <svg
              viewBox="0 0 1200 100"
              preserveAspectRatio="none"
              className="w-full h-full block"
            >
              <path
                d="M0,45 Q120,10 260,38 T540,32 T840,42 T1060,22 T1200,38 L1200,100 L0,100 Z"
                fill="#FFFDF9"
                stroke="#1E1B18"
                strokeWidth="3"
              />
            </svg>
          </div>
        </div>
      )}

      {/* Easter Egg del Monito + Carbón + Mancha de hollín */}
      {easterPhase !== 'idle' && (
        <div
          aria-live="polite"
          className={[
            'pointer-events-none fixed inset-0 z-50 flex items-center justify-center transition-opacity duration-700',
            easterPhase === 'fading' ? 'opacity-0' : 'opacity-100',
          ].join(' ')}
        >
          {/* Carbón volando en parábola hacia el centro */}
          {easterPhase === 'throwing' && (
            <svg
              viewBox="0 0 80 80"
              className="w-20 h-20 animate-coal-throw drop-shadow-[3px_4px_0px_rgba(30,27,24,0.35)]"
            >
              <polygon
                points="20,14 54,10 70,34 58,66 24,68 10,42"
                fill="#22201E"
                stroke="#1E1B18"
                strokeWidth="4"
              />
              <polygon points="24,20 48,18 54,34 32,38" fill="#3B3835" />
            </svg>
          )}

          {/* Mancha de hollín / tizne negro al impactar contra la pantalla */}
          {(easterPhase === 'splatted' || easterPhase === 'fading') && (
            <svg
              viewBox="0 0 260 260"
              className="w-60 h-60 sm:w-72 sm:h-72 animate-soot-splat"
            >
              {/* Halo de tizne difuso */}
              <circle cx="130" cy="130" r="82" fill="#1E1B18" opacity="0.22" />
              <circle cx="136" cy="126" r="58" fill="#1E1B18" opacity="0.38" />
              {/* Mancha central irregular */}
              <path
                d="M95,78 Q128,54 162,76 Q198,92 186,132 Q196,172 158,184 Q124,204 92,178 Q58,162 72,126 Q62,92 95,78 Z"
                fill="#1E1B18"
                opacity="0.72"
              />
              {/* Trozo de carbón estrellado */}
              <polygon
                points="106,102 142,96 158,124 146,154 112,156 96,130"
                fill="#262320"
                stroke="#1E1B18"
                strokeWidth="3.5"
              />
              {/* Salpicaduras de hollín */}
              {[
                [56, 86, 8],
                [206, 92, 9],
                [214, 152, 6],
                [64, 184, 7],
                [142, 46, 6],
                [178, 206, 8],
                [92, 212, 5],
                [44, 134, 5],
              ].map(([cx, cy, r], i) => (
                <circle key={i} cx={cx} cy={cy} r={r} fill="#1E1B18" opacity="0.65" />
              ))}
            </svg>
          )}

          {/* Monito navideño enojado + Globo de diálogo pidiendo silencio */}
          <div className="fixed bottom-4 right-3 sm:right-6 flex items-end gap-2 sm:gap-3 animate-modal-pop">
            <div className="relative bg-[#FFFDF9] border-2 border-[#1E1B18] rounded-2xl px-4 py-2.5 shadow-[4px_4px_0px_#1E1B18] mb-16 sm:mb-20">
              <p className="font-display font-black text-lg sm:text-xl text-[#C82828] whitespace-nowrap">
                ¡Shhh!
              </p>
              <div
                aria-hidden="true"
                className="absolute top-1/2 -right-2 -translate-y-1/2 w-3.5 h-3.5 bg-[#FFFDF9] border-t-2 border-r-2 border-[#1E1B18] rotate-45"
              />
            </div>

            <img
              src={grumpyMonkey}
              alt="Monito navideño enojado con carbón"
              className="w-28 sm:w-36 h-auto object-contain sticker-img"
            />
          </div>
        </div>
      )}
    </>
  );
};
