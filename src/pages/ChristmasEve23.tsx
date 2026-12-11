import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { ArrowLeft, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { STICKERS } from '../data/stickers';
import { Dec24Countdown, getTimeUntilDec24, isPreviewMode } from '../utils/dateUtils';
import { christmasAudio } from '../utils/christmasAudio';
import { MonkeyRunnerGame } from '../components/MonkeyRunnerGame';
import { Snowfall } from '../components/Snowfall';

export const ChristmasEve23: React.FC = () => {
  const previewMode = useMemo(() => isPreviewMode(), []);
  const backPath = previewMode ? '/?preview=true' : '/';

  const [countdown, setCountdown] = useState<Dec24Countdown>(() => getTimeUntilDec24());
  const [audioEnabled, setAudioEnabled] = useState(false);
  const userToggledOffRef = useRef(false);
  const celebratedRef = useRef(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getTimeUntilDec24());
    }, 1000);
    return () => {
      window.clearInterval(timer);
      christmasAudio.stop();
    };
  }, []);

  useEffect(() => {
    if (countdown.isReached && !celebratedRef.current) {
      celebratedRef.current = true;
      confetti({
        particleCount: 120,
        spread: 90,
        origin: { y: 0.55 },
        colors: ['#C82828', '#2B6E44', '#E5A93C', '#FFFDF9'],
      });
    }
  }, [countdown.isReached]);

  const toggleMusic = () => {
    if (audioEnabled) {
      userToggledOffRef.current = true;
      christmasAudio.stop();
      setAudioEnabled(false);
    } else {
      userToggledOffRef.current = false;
      christmasAudio.start();
      setAudioEnabled(true);
    }
  };

  // Inicia la música al primer toque en la pantalla/juego si el usuario no la silenció manualmente
  const handleFirstInteraction = useCallback(() => {
    if (!audioEnabled && !userToggledOffRef.current) {
      christmasAudio.start();
      setAudioEnabled(true);
    }
  }, [audioEnabled]);

  const units = [
    { label: 'Horas', value: countdown.hours },
    { label: 'Minutos', value: countdown.minutes },
    { label: 'Segundos', value: countdown.seconds },
  ];

  return (
    <div
      onPointerDown={handleFirstInteraction}
      className="relative min-h-screen bg-[#FDF8EE] text-[#1E1B18] py-6 sm:py-9 px-4"
    >
      <Snowfall />

      <div className="relative z-10 max-w-3xl mx-auto space-y-6">
        {/* Barra superior */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to={backPath}
            className="inline-flex items-center gap-2 bg-[#FFFDF9] hover:bg-[#F7C5BE]/30 text-[#1E1B18] font-display font-bold text-sm px-4 py-2 rounded-xl border-2 border-[#1E1B18] shadow-[4px_4px_0px_#1E1B18] active:translate-y-0.5 transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Volver al Calendario</span>
          </Link>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleMusic();
            }}
            className={[
              'inline-flex items-center gap-2 font-display font-bold text-sm px-4 py-2 rounded-xl border-2 border-[#1E1B18] shadow-[4px_4px_0px_#1E1B18] active:translate-y-0.5 transition-all',
              audioEnabled
                ? 'bg-[#2B6E44] text-[#FFFDF9]'
                : 'bg-[#E5A93C] text-[#1E1B18]',
            ].join(' ')}
          >
            {audioEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            <span>Música Navideña: {audioEnabled ? 'ON' : 'OFF'}</span>
          </button>
        </div>

        {/* Tarjeta principal del Countdown estilo sticker */}
        <section className="bg-[#FFFDF9] border-2 border-[#1E1B18] rounded-3xl p-5 sm:p-7 shadow-[4px_4px_0px_#1E1B18] text-center">
          <div className="flex justify-center mb-3">
            <div className="inline-flex items-center gap-1.5 bg-[#C82828] text-[#FFFDF9] font-display font-bold text-xs px-3.5 py-1 rounded-full border-2 border-[#1E1B18]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>23 de Diciembre · La Víspera</span>
            </div>
          </div>

          <h1 className="font-display font-black text-2xl sm:text-4xl text-[#C82828]">
            ¡Falta muy poco para el regalo final!
          </h1>
          <p className="text-sm sm:text-base font-bold text-[#1E1B18]/80 mt-1.5 max-w-lg mx-auto">
            Mientras esperás a que se destrabe el gran cierre del 24 a las 00:00 hs y ver tu ULTIMO ADVIENTO, jugate unas partidas.
          </p>

          {countdown.isReached ? (
            <div className="mt-5 bg-[#E5A93C]/30 border-2 border-[#1E1B18] rounded-2xl p-5">
              <p className="font-display font-black text-2xl sm:text-3xl text-[#C82828]">
                🎉 ¡YA LLEGÓ EL 24 DE DICIEMBRE! 🎄
              </p>
              <p className="text-sm font-bold text-[#1E1B18]/85 mt-1">
                ¡Volvé al calendario para abrir el regalo final!
              </p>
            </div>
          ) : (
            <div className="mt-5 grid grid-cols-3 gap-3 max-w-md mx-auto">
              {units.map((u) => (
                <div
                  key={u.label}
                  className="bg-[#FDF8EE] border-2 border-[#1E1B18] rounded-2xl py-3 px-2 shadow-[4px_4px_0px_#1E1B18]"
                >
                  <div className="font-display font-black text-3xl sm:text-4xl text-[#C82828] tabular-nums">
                    {String(u.value).padStart(2, '0')}
                  </div>
                  <div className="text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-[#2B6E44] mt-0.5">
                    {u.label}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Minijuego Monkey Runner Navideño */}
        <section className="bg-[#FFFDF9] border-2 border-[#1E1B18] rounded-3xl p-4 sm:p-6 shadow-[4px_4px_0px_#1E1B18]">
          <div className="flex items-center justify-center gap-3 mb-4">
            <img
              src={STICKERS.cuchaLuces}
              alt="Snoopy con luces"
              className="w-11 h-11 object-contain sticker-img"
            />
            <div className="text-left">
              <h2 className="font-display font-bold text-xl sm:text-2xl text-[#1E1B18] leading-tight">
                Monkey Runner Navideño
              </h2>
              <p className="text-xs sm:text-sm font-bold text-[#2B6E44]">
                ¡Superá tu récord mientras llega la medianoche!
              </p>
            </div>
          </div>

          <MonkeyRunnerGame
            audioEnabled={audioEnabled}
            onUserInteract={handleFirstInteraction}
          />
        </section>
      </div>
    </div>
  );
};
