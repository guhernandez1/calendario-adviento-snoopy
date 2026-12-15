import React, { useEffect, useMemo, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { ADVENT_DAYS, AdventDay } from '../data/adventDays';
import { isDayUnlocked, isPreviewMode, isTodayAdventDay } from '../utils/dateUtils';
import { HeaderBanner } from '../components/HeaderBanner';
import { DayCard } from '../components/DayCard';
import { DayModal } from '../components/DayModal';
import { EasterEggModal } from '../components/EasterEggModal';
import { TreeEasterEggModal } from '../components/TreeEasterEggModal';
import { SleepingSnoopyEasterEgg } from '../components/SleepingSnoopyEasterEgg';
import { SnowTriggerButton } from '../components/SnowTriggerButton';
import { LockedToast } from '../components/LockedToast';
import { Snowfall } from '../components/Snowfall';

const STORAGE_KEY = 'snoopy-advent-opened-days-2026';
const TREE_EGG_STORAGE_KEY = 'snoopy-advent-tree-easter-egg-2026';
const TREE_PILL_PADDING_PX = 16;

function loadOpenedDays(preview: boolean): number[] {
  if (preview) return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((n) => typeof n === 'number' && isDayUnlocked(n, false))
      : [];
  } catch {
    return [];
  }
}

export const HomeCalendar: React.FC = () => {
  const previewMode = useMemo(() => isPreviewMode(), []);
  const [openedDays, setOpenedDays] = useState<number[]>(() => loadOpenedDays(previewMode));
  const [selectedDay, setSelectedDay] = useState<AdventDay | null>(null);
  const [shakingDay, setShakingDay] = useState<number | null>(null);
  const [lockedToastDay, setLockedToastDay] = useState<number | null>(null);
  const [easterEggDay, setEasterEggDay] = useState<number | null>(null);
  const [treeEggOpen, setTreeEggOpen] = useState(false);
  const [treeOffset, setTreeOffset] = useState({ x: 0, y: 0 });
  const [isDraggingTree, setIsDraggingTree] = useState(false);
  const treeStartRef = useRef<{ x: number; y: number } | null>(null);
  const footerPillRef = useRef<HTMLDivElement | null>(null);
  const lockedClicksRef = useRef<Record<number, number>>({});
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (previewMode) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(openedDays));
    } catch {
      // Ignorar si localStorage no está disponible
    }
  }, [openedDays, previewMode]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const triggerConfetti = (isSpecial?: boolean) => {
    if (isSpecial) {
      confetti({
        particleCount: 110,
        spread: 85,
        origin: { y: 0.6 },
        colors: ['#D62828', '#5E0B0B', '#F7C5BE', '#F3E1B6', '#FFFFFF'],
      });
      window.setTimeout(() => {
        confetti({
          particleCount: 65,
          angle: 60,
          spread: 55,
          origin: { x: 0.1, y: 0.65 },
          colors: ['#D62828', '#5E0B0B', '#F3E1B6'],
        });
        confetti({
          particleCount: 65,
          angle: 120,
          spread: 55,
          origin: { x: 0.9, y: 0.65 },
          colors: ['#D62828', '#5E0B0B', '#F3E1B6'],
        });
      }, 220);
    } else {
      confetti({
        particleCount: 65,
        spread: 65,
        origin: { y: 0.65 },
        colors: ['#D62828', '#5E0B0B', '#F7C5BE', '#FFFFFF'],
      });
    }
  };

  const handleDayClick = (item: AdventDay) => {
    const unlocked = isDayUnlocked(item.day, previewMode);

    if (!unlocked) {
      setShakingDay(null);
      window.requestAnimationFrame(() => {
        setShakingDay(item.day);
      });
      window.setTimeout(() => setShakingDay(null), 520);

      const nextCount = (lockedClicksRef.current[item.day] ?? 0) + 1;
      if (nextCount >= 5) {
        lockedClicksRef.current[item.day] = 0;
        if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
        setLockedToastDay(null);
        setEasterEggDay(item.day);
      } else {
        lockedClicksRef.current[item.day] = nextCount;
        setLockedToastDay(item.day);
        if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
        toastTimerRef.current = window.setTimeout(() => setLockedToastDay(null), 4000);
      }
      return;
    }

    const isFirstOpen = !openedDays.includes(item.day);
    if (isFirstOpen) {
      setOpenedDays((prev) => [...prev, item.day]);
      triggerConfetti(item.isSpecial);
    } else if (item.isSpecial) {
      triggerConfetti(true);
    }

    setSelectedDay(item);
  };

  const handleTreePointerDown = (e: React.PointerEvent<HTMLSpanElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    treeStartRef.current = { x: e.clientX, y: e.clientY };
    setIsDraggingTree(true);
  };

  const handleTreePointerMove = (e: React.PointerEvent<HTMLSpanElement>) => {
    if (!isDraggingTree || !treeStartRef.current) return;
    const dx = e.clientX - treeStartRef.current.x;
    const dy = e.clientY - treeStartRef.current.y;
    const dist = Math.hypot(dx, dy);

    // Pequeña vibración de resistencia mientras lo saca de la pastilla
    if (dist > 24 && dist < 90) {
      const jitterX = Math.sin(dist * 0.7) * 3;
      const jitterY = Math.cos(dist * 0.7) * 3;
      setTreeOffset({ x: dx + jitterX, y: dy + jitterY });
    } else {
      setTreeOffset({ x: dx, y: dy });
    }
  };

  const handleTreePointerUp = (e: React.PointerEvent<HTMLSpanElement>) => {
    if (!isDraggingTree) return;
    const pillRect = footerPillRef.current?.getBoundingClientRect();
    const isOutsidePill = pillRect
      ? e.clientX < pillRect.left - TREE_PILL_PADDING_PX ||
        e.clientX > pillRect.right + TREE_PILL_PADDING_PX ||
        e.clientY < pillRect.top - TREE_PILL_PADDING_PX ||
        e.clientY > pillRect.bottom + TREE_PILL_PADDING_PX
      : false;

    setIsDraggingTree(false);
    treeStartRef.current = null;
    setTreeOffset({ x: 0, y: 0 });

    if (isOutsidePill) {
      confetti({
        particleCount: 110,
        spread: 85,
        origin: { y: 0.6 },
        colors: ['#C82828', '#2B6E44', '#E5A93C', '#FFFDF9'],
      });
      setTreeEggOpen(true);
    }
  };

  const handleClaimTreeEgg = () => {
    if (!previewMode) {
      try {
        localStorage.setItem(TREE_EGG_STORAGE_KEY, 'true');
      } catch {
        // Ignorar si localStorage no está disponible
      }
    }
    setTreeEggOpen(false);
    setTreeOffset({ x: 0, y: 0 });
  };

  return (
    <div className="relative min-h-screen">
      <Snowfall />

      <div className="relative z-10">
        <HeaderBanner
          openedCount={openedDays.length}
          totalDays={ADVENT_DAYS.length}
          previewMode={previewMode}
        />

        {/* Marco tipo lámina/póster con grilla compacta inspirada en la imagen */}
        <main className="max-w-4xl mx-auto px-4">
          <div className="bg-surface p-2.5 sm:p-4 rounded-2xl shadow-poster border border-burgundy/15">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-2.5">
              {ADVENT_DAYS.map((item) => {
                const unlocked = isDayUnlocked(item.day, previewMode);
                return (
                  <DayCard
                    key={item.day}
                    item={item}
                    isUnlocked={unlocked}
                    isOpened={unlocked && openedDays.includes(item.day)}
                    isToday={isTodayAdventDay(item.day)}
                    isShaking={shakingDay === item.day}
                    onClick={() => handleDayClick(item)}
                  />
                );
              })}
            </div>
          </div>

          <footer className="mt-10 text-center">
            <div
              ref={footerPillRef}
              className="inline-flex items-center gap-2 bg-surface border border-burgundy/20 rounded-full px-5 py-2 shadow-sm text-xs sm:text-sm font-bold text-burgundy/80"
            >
              <span>❄️</span>
              <span>Hecho con mucho amor para esta Navidad · Hora de Argentina</span>
              <span
                onPointerDown={handleTreePointerDown}
                onPointerMove={handleTreePointerMove}
                onPointerUp={handleTreePointerUp}
                onPointerCancel={handleTreePointerUp}
                onLostPointerCapture={handleTreePointerUp}
                style={{
                  touchAction: 'none',
                  display: 'inline-block',
                  transform: `translate3d(${treeOffset.x}px, ${treeOffset.y}px, 0)`,
                  transition: isDraggingTree
                    ? 'none'
                    : 'transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1)',
                  position: 'relative',
                  zIndex: isDraggingTree ? 60 : 'auto',
                  userSelect: 'none',
                }}
              >
                🎄
              </span>
            </div>
          </footer>

          <SleepingSnoopyEasterEgg />
        </main>
      </div>

      <DayModal
        dayItem={selectedDay}
        previewMode={previewMode}
        onClose={() => setSelectedDay(null)}
      />

      <LockedToast day={lockedToastDay} onClose={() => setLockedToastDay(null)} />

      <EasterEggModal day={easterEggDay} onClose={() => setEasterEggDay(null)} />

      <TreeEasterEggModal
        isOpen={treeEggOpen}
        onClaim={handleClaimTreeEgg}
        onClose={() => setTreeEggOpen(false)}
      />

      <SnowTriggerButton />
    </div>
  );
};
