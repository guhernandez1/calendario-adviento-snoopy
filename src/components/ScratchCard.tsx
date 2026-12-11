import React, { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles } from 'lucide-react';

interface ScratchCardProps {
  imageSrc: string;
  alt: string;
  caption?: string;
}

export const ScratchCard: React.FC<ScratchCardProps> = ({ imageSrc, alt, caption }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const strokeCountRef = useRef(0);

  const [isRevealed, setIsRevealed] = useState(false);
  const [imageReady, setImageReady] = useState(false);

  const paintScratchLayer = () => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;
    if (width === 0 || height === 0) return;

    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Fondo metálico festivo dorado/bordó estilo rasca y gana
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#E5A93C');
    grad.addColorStop(0.5, '#F3E1B6');
    grad.addColorStop(1, '#D4942A');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Trama sutil de puntitos festivos
    ctx.fillStyle = 'rgba(94, 11, 11, 0.14)';
    for (let y = 12; y < height; y += 22) {
      for (let x = 12; x < width; x += 22) {
        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Marco interior punteado
    ctx.strokeStyle = '#5E0B0B';
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 6]);
    ctx.strokeRect(10, 10, width - 20, height - 20);
    ctx.setLineDash([]);

    // Texto indicador en el centro
    ctx.fillStyle = '#5E0B0B';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 18px "Nunito", sans-serif';
    ctx.fillText('✨ ¡Raspá acá con el dedo! ✨', width / 2, height / 2 - 12);
    ctx.font = '700 13px "Nunito", sans-serif';
    ctx.fillStyle = 'rgba(94, 11, 11, 0.8)';
    ctx.fillText('Deslizá para descubrir la sorpresa', width / 2, height / 2 + 14);
  };

  useEffect(() => {
    if (!imageReady || isRevealed) return;
    paintScratchLayer();
  }, [imageReady, isRevealed]);

  const checkScratchProgress = () => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealed) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { width, height } = canvas;
    const pixels = ctx.getImageData(0, 0, width, height).data;
    let transparent = 0;
    const step = 16; // Muestreo rápido cada 16 píxeles
    let totalSampled = 0;

    for (let i = 3; i < pixels.length; i += 4 * step) {
      totalSampled++;
      if (pixels[i] < 128) transparent++;
    }

    if (totalSampled > 0 && transparent / totalSampled >= 0.52) {
      setIsRevealed(true);
      confetti({
        particleCount: 75,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#D62828', '#5E0B0B', '#F3E1B6', '#F7C5BE'],
      });
    }
  };

  const getLocalPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) * canvas.width) / rect.width,
      y: ((e.clientY - rect.top) * canvas.height) / rect.height,
    };
  };

  const scratchAt = (x: number, y: number) => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealed) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 44;

    const prev = lastPointRef.current;
    ctx.beginPath();
    if (prev) {
      ctx.moveTo(prev.x, prev.y);
      ctx.lineTo(x, y);
    } else {
      ctx.moveTo(x, y);
      ctx.lineTo(x + 0.1, y + 0.1);
    }
    ctx.stroke();

    lastPointRef.current = { x, y };
    strokeCountRef.current += 1;

    if (strokeCountRef.current % 8 === 0) {
      checkScratchProgress();
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (isRevealed) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    lastPointRef.current = null;
    const pt = getLocalPoint(e);
    scratchAt(pt.x, pt.y);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || isRevealed) return;
    const pt = getLocalPoint(e);
    scratchAt(pt.x, pt.y);
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    checkScratchProgress();
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between px-1">
        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-burgundy">
          <Sparkles className="w-3.5 h-3.5 text-crimson" />
          <span>{isRevealed ? '¡Sorpresa descubierta!' : 'Rasca y gana · Raspá la imagen'}</span>
        </span>
      </div>

      <div
        ref={containerRef}
        className="relative w-full overflow-hidden rounded-xl border-2 border-burgundy/25 bg-surface select-none"
      >
        <img
          src={imageSrc}
          alt={alt}
          onLoad={() => setImageReady(true)}
          className="w-full max-h-[340px] object-contain mx-auto pointer-events-none select-none"
        />

        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={{ touchAction: 'none' }}
          className={[
            'absolute inset-0 w-full h-full cursor-crosshair transition-opacity duration-500',
            isRevealed ? 'opacity-0 pointer-events-none' : 'opacity-100',
          ].join(' ')}
        />
      </div>

      {caption && isRevealed && (
        <p className="text-center font-display text-sm font-bold text-burgundy pt-1">
          ♥ {caption} ♥
        </p>
      )}
    </div>
  );
};
