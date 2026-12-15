import React, { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { Edit3, Heart, Send, Sparkles } from 'lucide-react';

interface CapsulePlans {
  plan1: string;
  plan2: string;
  plan3: string;
}

const CAPSULE_STORAGE_KEY = 'capsule_2027_plans';

function loadSavedCapsule(): CapsulePlans | null {
  try {
    const raw = localStorage.getItem(CAPSULE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      parsed &&
      typeof parsed.plan1 === 'string' &&
      typeof parsed.plan2 === 'string' &&
      typeof parsed.plan3 === 'string'
    ) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export const TimeCapsule20Modal: React.FC = () => {
  const [savedPlans, setSavedPlans] = useState<CapsulePlans | null>(() => loadSavedCapsule());
  const [isEditing, setIsEditing] = useState<boolean>(() => loadSavedCapsule() === null);

  const [plan1, setPlan1] = useState(savedPlans?.plan1 ?? '');
  const [plan2, setPlan2] = useState(savedPlans?.plan2 ?? '');
  const [plan3, setPlan3] = useState(savedPlans?.plan3 ?? '');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSealing, setIsSealing] = useState(false);
  const sealTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (sealTimerRef.current) window.clearTimeout(sealTimerRef.current);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const p1 = plan1.trim();
    const p2 = plan2.trim();
    const p3 = plan3.trim();

    if (!p1 || !p2 || !p3) {
      setErrorMsg('¡Completá los 3 planes antes de guardar tu notita!');
      return;
    }

    setErrorMsg('');
    setIsSubmitting(true);

    const payload: Record<string, string> = {
      'form-name': 'capsula-2027',
      'bot-field': '',
      plan1: p1,
      plan2: p2,
      plan3: p3,
    };

    try {
      await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(payload).toString(),
      });
    } catch {
      // En localhost sin servidor de Netlify Forms igual guardamos localmente
    }

    const nextSaved: CapsulePlans = { plan1: p1, plan2: p2, plan3: p3 };
    try {
      localStorage.setItem(CAPSULE_STORAGE_KEY, JSON.stringify(nextSaved));
    } catch {
      // Ignorar si localStorage no está disponible
    }

    setSavedPlans(nextSaved);
    setIsSubmitting(false);
    setIsSealing(true);

    if (sealTimerRef.current) window.clearTimeout(sealTimerRef.current);
    sealTimerRef.current = window.setTimeout(() => {
      setIsSealing(false);
      setIsEditing(false);
      confetti({
        particleCount: 90,
        spread: 75,
        origin: { y: 0.6 },
        colors: ['#C82828', '#2B6E44', '#E5A93C', '#FFFDF9'],
      });
    }, 2300);
  };

  if (isSealing) {
    return (
      <div className="py-6 flex flex-col items-center justify-center text-center select-none">
        <div
          style={{ perspective: '900px' }}
          className="relative w-64 sm:w-72 pt-12 pb-2 animate-envelope-store"
        >
          {/* Carta deslizándose hacia adentro del sobre */}
          <div className="mx-5 bg-[#FFFDF9] border-2 border-[#1E1B18] rounded-t-xl px-4 py-3 shadow-sm -mb-12 relative z-0 animate-letter-slide-in">
            <div className="h-2 w-20 bg-[#2B6E44]/40 rounded-full mb-2" />
            <div className="h-2 w-36 bg-[#1E1B18]/15 rounded-full mb-1.5" />
            <div className="h-2 w-28 bg-[#1E1B18]/15 rounded-full" />
          </div>

          {/* Cuerpo del sobre rojo */}
          <div className="relative z-10 h-36 bg-[#C82828] border-2 border-[#1E1B18] rounded-2xl shadow-[4px_4px_0px_#1E1B18] overflow-visible flex items-center justify-center">
            {/* Solapa 3D que se cierra */}
            <div
              className="absolute inset-x-0 top-0 h-20 z-20 animate-flap-close"
              style={{ backfaceVisibility: 'visible' }}
            >
              <div
                className="w-full h-full bg-[#A61C1C] border-b-2 border-[#1E1B18] rounded-t-xl"
                style={{ clipPath: 'polygon(0 0, 50% 100%, 100% 0)' }}
              />
            </div>

            {/* Sello dorado de corazón al cerrarse */}
            <div className="relative z-30 mt-3 w-12 h-12 rounded-full bg-[#E5A93C] border-2 border-[#1E1B18] shadow-[2px_2px_0px_#1E1B18] flex items-center justify-center animate-wax-stamp">
              <Heart className="w-6 h-6 text-[#C82828] fill-[#C82828]" />
            </div>
          </div>
        </div>

        <p className="font-display font-bold text-base sm:text-lg text-[#C82828] mt-3">
          Cerrando y guardando tu notita... 💌✨
        </p>
      </div>
    );
  }

  if (savedPlans && !isEditing) {
    return (
      <div className="space-y-4 animate-modal-pop">
        <div className="bg-[#FDF8EE] border-2 border-[#1E1B18] rounded-2xl p-4 sm:p-5 shadow-[4px_4px_0px_#1E1B18]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-dashed border-[#1E1B18]/20 pb-3 mb-4">
            <span className="inline-flex items-center gap-1.5 bg-[#E5A93C] text-[#1E1B18] font-display font-bold text-xs px-3 py-1 rounded-full border-2 border-[#1E1B18] shadow-[2px_2px_0px_#1E1B18]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>✨ Notita guardada para tu duende monito✨</span>
            </span>

            <button
              type="button"
              onClick={() => {
                setPlan1(savedPlans.plan1);
                setPlan2(savedPlans.plan2);
                setPlan3(savedPlans.plan3);
                setIsEditing(true);
              }}
              className="inline-flex items-center gap-1 text-xs font-extrabold text-[#1E1B18]/70 hover:text-[#C82828] underline"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Editar notita</span>
            </button>
          </div>

          <div className="space-y-3">
            {[
              { num: 'Plan #1', text: savedPlans.plan1 },
              { num: 'Plan #2', text: savedPlans.plan2 },
              { num: 'Plan #3', text: savedPlans.plan3 },
            ].map((item) => (
              <div
                key={item.num}
                className="bg-[#FFFDF9] border-2 border-[#1E1B18] rounded-xl p-3 shadow-[2px_2px_0px_#1E1B18]"
              >
                <span className="inline-block font-display font-bold text-xs text-[#2B6E44] uppercase tracking-wider mb-0.5">
                  {item.num}
                </span>
                <p className="text-sm sm:text-base font-bold text-[#1E1B18] whitespace-pre-line">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-4 pt-3 border-t border-dashed border-[#1E1B18]/20 flex items-center justify-center gap-1.5 text-xs font-extrabold text-[#C82828]">
            <Heart className="w-3.5 h-3.5 fill-[#C82828]" />
            <span>¡Anotadísimo para nuestro 2027 juntos!</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="bg-[#FDF8EE] border-2 border-[#1E1B18] rounded-2xl p-4 sm:p-5 shadow-[4px_4px_0px_#1E1B18]">
        <p className="text-sm sm:text-[15px] font-bold text-[#1E1B18]/85 leading-relaxed mb-4">
          Quiero que me dejes una notita con 3 planes, salidas o cosas que tengas ganas de que hagamos juntos en el 2027 ✨
        </p>

        <form
          name="capsula-2027"
          method="POST"
          data-netlify="true"
          onSubmit={handleSubmit}
          className="space-y-3"
        >
          <input type="hidden" name="form-name" value="capsula-2027" />

          <div>
            <label
              htmlFor="capsule-plan-1"
              className="block font-display font-bold text-xs uppercase tracking-wider text-[#2B6E44] mb-1"
            >
              Plan #1
            </label>
            <textarea
              id="capsule-plan-1"
              name="plan1"
              rows={2}
              value={plan1}
              onChange={(e) => setPlan1(e.target.value)}
              placeholder="1. Un lugar al que quieras que vayamos..."
              className="w-full bg-[#FFFDF9] border-2 border-[#1E1B18] rounded-xl px-3.5 py-2 text-sm font-bold text-[#1E1B18] placeholder:text-[#1E1B18]/40 focus:outline-none focus:ring-2 focus:ring-[#E5A93C] resize-none"
            />
          </div>

          <div>
            <label
              htmlFor="capsule-plan-2"
              className="block font-display font-bold text-xs uppercase tracking-wider text-[#2B6E44] mb-1"
            >
              Plan #2
            </label>
            <textarea
              id="capsule-plan-2"
              name="plan2"
              rows={2}
              value={plan2}
              onChange={(e) => setPlan2(e.target.value)}
              placeholder="2. Una cita o salida pendiente..."
              className="w-full bg-[#FFFDF9] border-2 border-[#1E1B18] rounded-xl px-3.5 py-2 text-sm font-bold text-[#1E1B18] placeholder:text-[#1E1B18]/40 focus:outline-none focus:ring-2 focus:ring-[#E5A93C] resize-none"
            />
          </div>

          <div>
            <label
              htmlFor="capsule-plan-3"
              className="block font-display font-bold text-xs uppercase tracking-wider text-[#2B6E44] mb-1"
            >
              Plan #3
            </label>
            <textarea
              id="capsule-plan-3"
              name="plan3"
              rows={2}
              value={plan3}
              onChange={(e) => setPlan3(e.target.value)}
              placeholder="3. Algo nuevo que hagamos juntos en 2027..."
              className="w-full bg-[#FFFDF9] border-2 border-[#1E1B18] rounded-xl px-3.5 py-2 text-sm font-bold text-[#1E1B18] placeholder:text-[#1E1B18]/40 focus:outline-none focus:ring-2 focus:ring-[#E5A93C] resize-none"
            />
          </div>

          {errorMsg && (
            <p className="text-xs font-extrabold text-[#C82828] bg-[#C82828]/10 border border-[#C82828]/40 rounded-lg px-3 py-1.5">
              {errorMsg}
            </p>
          )}

          <div className="pt-1 flex flex-wrap items-center justify-between gap-2">
            {savedPlans && (
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="text-xs font-extrabold text-[#1E1B18]/70 hover:text-[#1E1B18] underline"
              >
                Cancelar edición
              </button>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="ml-auto inline-flex items-center justify-center gap-2 bg-[#C82828] hover:bg-[#A61C1C] disabled:opacity-60 text-[#FFFDF9] font-display font-bold text-sm sm:text-base px-5 py-2.5 rounded-xl border-2 border-[#1E1B18] shadow-[3px_3px_0px_#1E1B18] hover:-translate-y-0.5 active:translate-y-0.5 transition-all"
            >
              <Send className="w-4 h-4" />
              <span>{isSubmitting ? 'Guardando...' : 'Guardar mi notita 💌'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
