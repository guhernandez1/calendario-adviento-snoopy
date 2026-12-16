import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Gift, RotateCcw, Trophy } from 'lucide-react';
import { christmasAudio } from '../utils/christmasAudio';
import { AcaiRewardModal } from './AcaiRewardModal';

interface MonkeyRunnerGameProps {
  audioEnabled: boolean;
  onUserInteract?: () => void;
}

type ObstacleKind = 'pine' | 'candy' | 'gifts';

interface Obstacle {
  x: number;
  width: number;
  height: number;
  kind: ObstacleKind;
}

// Récord de Guille a superar para desbloquear el premio secreto del Açaí
const RECORD_A_SUPERAR = 5085;
const ACAI_UNLOCKED_KEY = 'acai_easter_egg_unlocked';
const RECORD_STORAGE_KEY = 'monkey-runner-record-2026';

function loadAcaiUnlocked(): boolean {
  try {
    return localStorage.getItem(ACAI_UNLOCKED_KEY) === 'true';
  } catch {
    return false;
  }
}
const CANVAS_W = 600;
const CANVAS_H = 240;
const GROUND_Y = 196;
const MONKEY_X = 68;
const MONKEY_W = 42;
const MONKEY_H = 48;

function loadRecord(): number {
  try {
    const val = Number(localStorage.getItem(RECORD_STORAGE_KEY) || '0');
    return Number.isFinite(val) && val > RECORD_A_SUPERAR ? val : RECORD_A_SUPERAR;
  } catch {
    return RECORD_A_SUPERAR;
  }
}

function saveRecord(score: number) {
  try {
    localStorage.setItem(RECORD_STORAGE_KEY, String(score));
  } catch {
    // Ignorar si localStorage no está disponible
  }
}

function drawMonkey(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  frame: number,
  isJumping: boolean,
  isDead: boolean
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.lineWidth = 2.2;
  ctx.strokeStyle = '#1E1B18';
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // Cola enrulada
  ctx.beginPath();
  ctx.moveTo(4, 34);
  ctx.bezierCurveTo(-10, 26, -12, 12, -3, 14);
  ctx.stroke();

  // Patitas animadas
  const legSwing = isJumping ? 4 : Math.sin(frame * 0.35) * 6;
  ctx.fillStyle = '#7A4928';
  // Pierna trasera
  ctx.beginPath();
  ctx.roundRect(10 - legSwing * 0.5, 38, 8, 10, 4);
  ctx.fill();
  ctx.stroke();
  // Pierna delantera
  ctx.beginPath();
  ctx.roundRect(22 + legSwing * 0.5, 38, 8, 10, 4);
  ctx.fill();
  ctx.stroke();

  // Cuerpo
  ctx.fillStyle = '#8D5524';
  ctx.beginPath();
  ctx.ellipse(21, 32, 12, 11, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Pancita clara
  ctx.fillStyle = '#F2CBA5';
  ctx.beginPath();
  ctx.ellipse(23, 33, 7, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Orejas
  ctx.fillStyle = '#8D5524';
  ctx.beginPath();
  ctx.arc(8, 17, 5.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(34, 17, 5.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Cabeza
  ctx.fillStyle = '#8D5524';
  ctx.beginPath();
  ctx.arc(21, 17, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Cara / hocico claro
  ctx.fillStyle = '#F2CBA5';
  ctx.beginPath();
  ctx.ellipse(23, 20, 9.5, 7.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Ojos
  ctx.fillStyle = '#1E1B18';
  if (isDead) {
    // Ojos en X al chocar
    ctx.beginPath();
    ctx.moveTo(17, 13);
    ctx.lineTo(21, 17);
    ctx.moveTo(21, 13);
    ctx.lineTo(17, 17);
    ctx.moveTo(25, 13);
    ctx.lineTo(29, 17);
    ctx.moveTo(29, 13);
    ctx.lineTo(25, 17);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.arc(19, 15, 2.2, 0, Math.PI * 2);
    ctx.arc(27, 15, 2.2, 0, Math.PI * 2);
    ctx.fill();
    // Sonrisa
    ctx.beginPath();
    ctx.arc(23, 21.5, 4, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  }

  // Gorro rojo de Papá Noel con pompón blanco
  ctx.fillStyle = '#C82828';
  ctx.beginPath();
  ctx.moveTo(9, 10);
  ctx.quadraticCurveTo(18, -8, 33, 6);
  ctx.lineTo(35, 11);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Borde blanco del gorro
  ctx.fillStyle = '#FFFDF9';
  ctx.beginPath();
  ctx.roundRect(7, 7, 29, 5.5, 3);
  ctx.fill();
  ctx.stroke();

  // Pompón blanco
  ctx.beginPath();
  ctx.arc(36, 7, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

function drawObstacle(ctx: CanvasRenderingContext2D, obs: Obstacle) {
  ctx.save();
  ctx.translate(obs.x, GROUND_Y - obs.height);
  ctx.lineWidth = 2.2;
  ctx.strokeStyle = '#1E1B18';
  ctx.lineJoin = 'round';

  if (obs.kind === 'pine') {
    const w = obs.width;
    const h = obs.height;
    // Tronco
    ctx.fillStyle = '#7A4928';
    ctx.fillRect(w / 2 - 4, h - 10, 8, 10);
    ctx.strokeRect(w / 2 - 4, h - 10, 8, 10);

    // Pino verde
    ctx.fillStyle = '#2B6E44';
    ctx.beginPath();
    ctx.moveTo(w / 2, 6);
    ctx.lineTo(w - 2, h - 8);
    ctx.lineTo(2, h - 8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Estrella dorada
    ctx.fillStyle = '#E5A93C';
    ctx.beginPath();
    ctx.arc(w / 2, 5, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Bolitas rojas
    ctx.fillStyle = '#C82828';
    ctx.beginPath();
    ctx.arc(w / 2 - 5, h - 18, 2.8, 0, Math.PI * 2);
    ctx.arc(w / 2 + 5, h - 24, 2.8, 0, Math.PI * 2);
    ctx.fill();
  } else if (obs.kind === 'candy') {
    // Bastón de caramelo
    ctx.fillStyle = '#FFFDF9';
    ctx.beginPath();
    ctx.roundRect(8, 10, 9, obs.height - 10, 4);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(17, 11, 9, Math.PI, 0, false);
    ctx.lineWidth = 9;
    ctx.strokeStyle = '#C82828';
    ctx.stroke();

    ctx.lineWidth = 2.2;
    ctx.strokeStyle = '#1E1B18';
    ctx.beginPath();
    ctx.arc(17, 11, 13.5, Math.PI, 0, false);
    ctx.stroke();

    // Franjas rojas
    ctx.fillStyle = '#C82828';
    ctx.fillRect(9, 18, 7, 5);
    ctx.fillRect(9, 29, 7, 5);
  } else {
    // Pila de regalos
    ctx.fillStyle = '#C82828';
    ctx.fillRect(2, obs.height - 22, 26, 22);
    ctx.strokeRect(2, obs.height - 22, 26, 22);
    ctx.fillStyle = '#E5A93C';
    ctx.fillRect(13, obs.height - 22, 4, 22);

    // Regalo superior
    ctx.fillStyle = '#2B6E44';
    ctx.fillRect(6, obs.height - 38, 18, 16);
    ctx.strokeRect(6, obs.height - 38, 18, 16);
    ctx.fillStyle = '#E5A93C';
    ctx.fillRect(13, obs.height - 38, 4, 16);
  }

  ctx.restore();
}

export const MonkeyRunnerGame: React.FC<MonkeyRunnerGameProps> = ({
  audioEnabled,
  onUserInteract,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioEnabledRef = useRef(audioEnabled);
  audioEnabledRef.current = audioEnabled;

  const [score, setScore] = useState(0);
  const [record, setRecord] = useState<number>(() => loadRecord());
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'gameover'>('idle');
  const [acaiUnlocked, setAcaiUnlocked] = useState<boolean>(() => loadAcaiUnlocked());
  const [acaiModalOpen, setAcaiModalOpen] = useState(false);

  const acaiUnlockedRef = useRef(acaiUnlocked);
  acaiUnlockedRef.current = acaiUnlocked;

  const stateRef = useRef({
    status: 'idle' as 'idle' | 'playing' | 'gameover',
    monkeyY: GROUND_Y - MONKEY_H,
    velocityY: 0,
    speed: 4.5,
    distance: 0,
    frame: 0,
    nextSpawnIn: 60,
    obstacles: [] as Obstacle[],
    clouds: [80, 260, 460],
  });

  const resetAndStart = useCallback(() => {
    const s = stateRef.current;
    s.status = 'playing';
    s.monkeyY = GROUND_Y - MONKEY_H;
    s.velocityY = 0;
    s.speed = 4.5;
    s.distance = 0;
    s.frame = 0;
    s.nextSpawnIn = 55;
    s.obstacles = [];
    setScore(0);
    setGameState('playing');
  }, []);

  const triggerJump = useCallback(() => {
    onUserInteract?.();
    const s = stateRef.current;

    if (s.status === 'idle') {
      resetAndStart();
      s.velocityY = -11.4;
      christmasAudio.playJumpSound(audioEnabledRef.current);
      return;
    }

    if (s.status === 'gameover') {
      return;
    }

    const onGround = s.monkeyY >= GROUND_Y - MONKEY_H - 1;
    if (onGround) {
      s.velocityY = -11.4;
      christmasAudio.playJumpSound(audioEnabledRef.current);
    }
  }, [onUserInteract, resetAndStart]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault();
        if (stateRef.current.status === 'gameover') {
          resetAndStart();
        } else {
          triggerJump();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [resetAndStart, triggerJump]);

  useEffect(() => {
    let rafId = 0;

    const loop = () => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (canvas && ctx) {
        const s = stateRef.current;
        s.frame += 1;

        if (s.status === 'playing') {
          // Física del salto
          s.velocityY += 0.56;
          s.monkeyY += s.velocityY;
          if (s.monkeyY > GROUND_Y - MONKEY_H) {
            s.monkeyY = GROUND_Y - MONKEY_H;
            s.velocityY = 0;
          }

          // Velocidad gradual y puntuación
          s.speed = Math.min(9.5, 4.5 + s.distance / 520);
          s.distance += s.speed * 0.16;
          const currentScore = Math.floor(s.distance);
          if (currentScore !== score) {
            setScore(currentScore);
          }

          // Spawn de obstáculos
          s.nextSpawnIn -= 1;
          if (s.nextSpawnIn <= 0) {
            const kinds: ObstacleKind[] = ['pine', 'candy', 'gifts'];
            const kind = kinds[Math.floor(Math.random() * kinds.length)];
            const dims =
              kind === 'pine'
                ? { width: 30, height: 42 }
                : kind === 'candy'
                  ? { width: 26, height: 40 }
                  : { width: 30, height: 38 };

            s.obstacles.push({
              x: CANVAS_W + 20,
              width: dims.width,
              height: dims.height,
              kind,
            });
            const minGap = Math.max(46, Math.round(78 - s.speed * 3));
            s.nextSpawnIn = minGap + Math.floor(Math.random() * 44);
          }

          // Mover obstáculos y chequear colisiones
          for (let i = s.obstacles.length - 1; i >= 0; i--) {
            const obs = s.obstacles[i];
            obs.x -= s.speed;

            if (obs.x + obs.width < -20) {
              s.obstacles.splice(i, 1);
              continue;
            }

            // Hitbox amigable
            const mLeft = MONKEY_X + 10;
            const mRight = MONKEY_X + MONKEY_W - 8;
            const mTop = s.monkeyY + 8;
            const mBottom = s.monkeyY + MONKEY_H - 4;

            const oLeft = obs.x + 5;
            const oRight = obs.x + obs.width - 5;
            const oTop = GROUND_Y - obs.height + 6;
            const oBottom = GROUND_Y;

            if (mRight > oLeft && mLeft < oRight && mBottom > oTop && mTop < oBottom) {
              s.status = 'gameover';
              setGameState('gameover');
              christmasAudio.playCrashSound(audioEnabledRef.current);

              const finalScore = Math.floor(s.distance);
              setScore(finalScore);
              setRecord((prev) => {
                const best = Math.max(prev, finalScore);
                if (best > prev) saveRecord(best);
                return best;
              });

              if (finalScore > RECORD_A_SUPERAR && !acaiUnlockedRef.current) {
                setAcaiModalOpen(true);
              }
              break;
            }
          }

          // Nubes decorativas
          s.clouds = s.clouds.map((cx) => (cx < -60 ? CANVAS_W + 40 : cx - s.speed * 0.25));
        }

        // --- Render ---
        ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
        ctx.fillStyle = '#FDF8EE';
        ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

        // Nubes/copos suaves
        ctx.fillStyle = '#F3E9D7';
        s.clouds.forEach((cx, i) => {
          const cy = 42 + (i % 2) * 24;
          ctx.beginPath();
          ctx.arc(cx, cy, 14, 0, Math.PI * 2);
          ctx.arc(cx + 14, cy - 4, 16, 0, Math.PI * 2);
          ctx.arc(cx + 28, cy, 12, 0, Math.PI * 2);
          ctx.fill();
        });

        // Suelo nevado
        ctx.fillStyle = '#FFFDF9';
        ctx.fillRect(0, GROUND_Y, CANVAS_W, CANVAS_H - GROUND_Y);
        ctx.strokeStyle = '#1E1B18';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(0, GROUND_Y);
        ctx.lineTo(CANVAS_W, GROUND_Y);
        ctx.stroke();

        // Obstáculos
        for (const obs of s.obstacles) {
          drawObstacle(ctx, obs);
        }

        // Monito navideño
        const isJumping = s.monkeyY < GROUND_Y - MONKEY_H - 1;
        drawMonkey(
          ctx,
          MONKEY_X,
          s.monkeyY,
          s.frame,
          isJumping,
          s.status === 'gameover'
        );
      }

      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);
    return () => window.cancelAnimationFrame(rafId);
  }, [score]);

  const handleClaimAcai = () => {
    try {
      localStorage.setItem(ACAI_UNLOCKED_KEY, 'true');
    } catch {
      // Ignorar si localStorage no está disponible
    }
    setAcaiUnlocked(true);
    setAcaiModalOpen(false);
  };

  return (
    <div className="w-full max-w-[600px] mx-auto">
      {/* Barra de puntaje */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5 px-1">
        <div className="inline-flex items-center gap-2 bg-[#FFFDF9] border-2 border-[#1E1B18] rounded-xl px-3.5 py-1 shadow-[3px_3px_0px_#1E1B18] font-display font-bold text-sm sm:text-base text-[#1E1B18]">
          <span>PUNTOS:</span>
          <span className="text-[#C82828] tabular-nums">{score}</span>
        </div>

        <div className="flex items-center gap-2">
          {acaiUnlocked && (
            <button
              type="button"
              onClick={() => setAcaiModalOpen(true)}
              className="inline-flex items-center gap-1 bg-[#6B21A8] hover:bg-[#581C87] text-[#FFFDF9] border-2 border-[#1E1B18] rounded-xl px-2.5 py-1 shadow-[3px_3px_0px_#1E1B18] font-display font-bold text-xs sm:text-sm transition-all"
            >
              <Gift className="w-3.5 h-3.5" />
              <span>Ver mi premio</span>
            </button>
          )}

          <div className="inline-flex items-center gap-1.5 bg-[#E5A93C] border-2 border-[#1E1B18] rounded-xl px-3.5 py-1 shadow-[3px_3px_0px_#1E1B18] font-display font-bold text-sm sm:text-base text-[#1E1B18]">
            <Trophy className="w-4 h-4" />
            <span>Mi récord:</span>
            <span className="tabular-nums">{record}</span>
          </div>
        </div>
      </div>

      {/* Contenedor del canvas estilo sticker */}
      <div className="relative bg-[#FDF8EE] border-2 border-[#1E1B18] rounded-2xl shadow-[4px_4px_0px_#1E1B18] overflow-hidden">
        <canvas
          ref={canvasRef}
          width={CANVAS_W}
          height={CANVAS_H}
          onPointerDown={triggerJump}
          style={{ touchAction: 'none' }}
          className="block w-full h-auto cursor-pointer select-none"
        />

        {/* Overlay inicial */}
        {gameState === 'idle' && (
          <button
            type="button"
            onClick={triggerJump}
            className="absolute inset-0 flex flex-col items-center justify-center bg-[#FDF8EE]/45 backdrop-blur-[1px] cursor-pointer"
          >
            <div className="bg-[#FFFDF9] border-2 border-[#1E1B18] rounded-2xl px-5 py-3 shadow-[4px_4px_0px_#1E1B18] text-center">
              <p className="font-display font-bold text-lg text-[#C82828]">
                🐒 Monkey Runner Navideño 🎅
              </p>
              <p className="text-xs sm:text-sm font-extrabold text-[#1E1B18]/80 mt-0.5">
                Tocá la pantalla o apretá Espacio / ↑ para saltar
              </p>
            </div>
          </button>
        )}

        {/* Overlay Game Over */}
        {gameState === 'gameover' && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#1E1B18]/35 p-3">
            <div className="bg-[#FFFDF9] border-2 border-[#1E1B18] rounded-2xl px-5 py-4 shadow-[4px_4px_0px_#1E1B18] text-center max-w-xs w-full animate-modal-pop">
              <p className="font-display font-bold text-xl text-[#C82828]">
                ¡Se tropezó el monito! 💥
              </p>
              <p className="text-xs sm:text-sm font-bold text-[#1E1B18]/80 mt-1">
                Hiciste <strong className="text-[#2B6E44]">{score} puntos</strong>. ¡Se distrajo mirando los regalos!
              </p>
              <button
                type="button"
                onClick={resetAndStart}
                className="mt-3 inline-flex items-center justify-center gap-1.5 bg-[#C82828] hover:bg-[#A61C1C] text-[#FFFDF9] font-display font-bold text-sm px-4 py-2 rounded-xl border-2 border-[#1E1B18] shadow-[2px_2px_0px_#1E1B18] active:translate-y-0.5 transition-all"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Volver a intentar</span>
              </button>
            </div>
          </div>
        )}
      </div>

      <p className="text-center text-xs font-bold text-[#1E1B18]/65 mt-2">
        Saltá los pinos, bastones y regalos · Tocá el juego o usá Espacio / ↑
      </p>

      <AcaiRewardModal
        isOpen={acaiModalOpen}
        audioEnabled={audioEnabled}
        alreadyUnlocked={acaiUnlocked}
        onClaim={handleClaimAcai}
        onClose={() => setAcaiModalOpen(false)}
      />
    </div>
  );
};
