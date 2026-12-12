import React, { useEffect, useRef, useState } from 'react';
import snoopyResting from '../assets/stickers/snoopy-resting.png';

interface PawStep {
  id: number;
  offsetX: number;
  rotate: number;
  isLeft: boolean;
}

const PAW_STEPS: PawStep[] = [
  { id: 1, offsetX: -28, rotate: 160, isLeft: true },
  { id: 2, offsetX: 16, rotate: 192, isLeft: false },
  { id: 3, offsetX: -18, rotate: 155, isLeft: true },
  { id: 4, offsetX: 26, rotate: 188, isLeft: false },
  { id: 5, offsetX: -14, rotate: 164, isLeft: true },
  { id: 6, offsetX: 22, rotate: 196, isLeft: false },
  { id: 7, offsetX: -22, rotate: 158, isLeft: true },
  { id: 8, offsetX: 12, rotate: 185, isLeft: false },
];

const PawPrintSvg: React.FC<{ isLeft: boolean }> = ({ isLeft }) => (
  <svg
    viewBox="0 0 40 44"
    className={`w-7 h-8 text-[#1E1B18]/35 ${isLeft ? '' : '-scale-x-100'}`}
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M20 20 C12 20, 8 27, 10 33 C11.5 37.5, 16 39, 20 39 C24 39, 28.5 37.5, 30 33 C32 27, 28 20, 20 20 Z" />
    <ellipse cx="9" cy="15" rx="3.3" ry="4.6" transform="rotate(-18 9 15)" />
    <ellipse cx="16.2" cy="9.5" rx="3.2" ry="4.8" transform="rotate(-6 16.2 9.5)" />
    <ellipse cx="24" cy="9.5" rx="3.2" ry="4.8" transform="rotate(8 24 9.5)" />
    <ellipse cx="31" cy="15" rx="3.3" ry="4.6" transform="rotate(20 31 15)" />
  </svg>
);

const LIGHT_GLOWS = [
  { left: '19%', top: '44%', color: '#E5A93C', delay: '0s' },
  { left: '28%', top: '28%', color: '#2B6E44', delay: '0.45s' },
  { left: '47%', top: '51%', color: '#E5A93C', delay: '0.9s' },
  { left: '53%', top: '47%', color: '#4B9CD3', delay: '0.25s' },
  { left: '22%', top: '87%', color: '#E5A93C', delay: '0.7s' },
  { left: '44%', top: '84%', color: '#C82828', delay: '1.1s' },
];

export const SleepingSnoopyEasterEgg: React.FC = () => {
  const [visiblePaws, setVisiblePaws] = useState<number[]>([]);
  const [sceneVisible, setSceneVisible] = useState(false);
  const pawRefs = useRef<(HTMLDivElement | null)[]>([]);
  const sceneRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const pawId = entry.target.getAttribute('data-paw-id');
          if (pawId) {
            const num = Number(pawId);
            setVisiblePaws((prev) => (prev.includes(num) ? prev : [...prev, num]));
          } else if (entry.target === sceneRef.current) {
            setSceneVisible(true);
          }
        });
      },
      { threshold: 0.25 }
    );

    pawRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });
    if (sceneRef.current) observer.observe(sceneRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      aria-label="Sorpresa oculta al final de la página"
      className="relative min-h-[78vh] pt-24 pb-16 px-4 flex flex-col items-center justify-between overflow-hidden"
    >
      {/* Rastro progresivo de huellitas de Snoopy */}
      <div className="w-full max-w-xs mx-auto flex flex-col items-center gap-10 py-6">
        {PAW_STEPS.map((step, idx) => {
          const isVisible = visiblePaws.includes(step.id);
          return (
            <div
              key={step.id}
              ref={(el) => {
                pawRefs.current[idx] = el;
              }}
              data-paw-id={step.id}
              style={{
                transform: `translateX(${step.offsetX}px) rotate(${step.rotate}deg) scale(${isVisible ? 1 : 0.65})`,
              }}
              className={[
                'transition-all duration-500 ease-out',
                isVisible ? 'opacity-100' : 'opacity-0',
              ].join(' ')}
            >
              <PawPrintSvg isLeft={step.isLeft} />
            </div>
          );
        })}
      </div>

      {/* Escena final: Snoopy Santa panzón descansando entre luces enredadas */}
      <div
        ref={sceneRef}
        className={[
          'mt-8 w-full max-w-md mx-auto flex flex-col items-center transition-all duration-700',
          sceneVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6',
        ].join(' ')}
      >
        {/* Globo de diálogo estilo sticker */}
        <div className="relative bg-[#FFFDF9] border-2 border-[#1E1B18] rounded-2xl px-4 py-2.5 shadow-[3px_3px_0px_#1E1B18] text-center max-w-xs mb-4">
          <p className="font-body font-extrabold text-xs sm:text-sm text-[#1E1B18] leading-snug">
            Shhh... Papá Noel está descansando para el día siguiente 💤💤💤💤💤
          </p>
          <div
            aria-hidden="true"
            className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3.5 h-3.5 bg-[#FFFDF9] border-r-2 border-b-2 border-[#1E1B18] rotate-45"
          />
        </div>

        {/* Ilustración de Snoopy Santa durmiendo con animaciones sutiles */}
        <div className="relative w-full max-w-[360px]">
          {/* Letras Zzz flotantes saliendo del hocico */}
          <div
            aria-hidden="true"
            className="absolute left-[56%] top-[6%] z-20 pointer-events-none select-none font-display font-bold text-[#1E1B18]"
          >
            <span className="inline-block text-lg animate-zzz">Z</span>
            <span
              className="inline-block text-base ml-1 animate-zzz"
              style={{ animationDelay: '0.75s' }}
            >
              z
            </span>
            <span
              className="inline-block text-xs ml-1 animate-zzz"
              style={{ animationDelay: '1.5s' }}
            >
              z
            </span>
          </div>

          <div className="relative animate-snoopy-breathe">
            <img
              src={snoopyResting}
              alt="Snoopy vestido de Papá Noel panzón durmiendo entre luces navideñas enredadas"
              loading="lazy"
              className="w-full h-auto object-contain select-none pointer-events-none sticker-img"
            />

            {/* Destellos suaves sobre las lucecitas navideñas */}
            {LIGHT_GLOWS.map((glow, idx) => (
              <span
                key={idx}
                aria-hidden="true"
                style={{
                  left: glow.left,
                  top: glow.top,
                  backgroundColor: glow.color,
                  animationDelay: glow.delay,
                }}
                className="absolute w-3.5 h-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[5px] animate-bulb pointer-events-none"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
