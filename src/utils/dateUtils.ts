export const ADVENT_YEAR = 2026;
export const ADVENT_MONTH = 12; // Diciembre
export const ARGENTINA_TIMEZONE = 'America/Argentina/Buenos_Aires';

export interface ArgentinaDateParts {
  year: number;
  month: number; // 1-12
  day: number;   // 1-31
  hour: number;
  minute: number;
  second: number;
}

/**
 * Obtiene la fecha y hora actual en la zona horaria de Argentina (UTC-3).
 */
export function getArgentinaDateParts(now: Date = new Date()): ArgentinaDateParts {
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: ARGENTINA_TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? '0');

  return {
    year: get('year'),
    month: get('month'),
    day: get('day'),
    hour: get('hour') % 24,
    minute: get('minute'),
    second: get('second'),
  };
}

/**
 * Detecta si la URL tiene ?preview=true para desbloquear todos los días en modo prueba.
 */
export function isPreviewMode(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return params.get('preview') === 'true';
}

/**
 * Un día N (12..24) está desbloqueado si:
 * - Está activo ?preview=true, o
 * - Ya pasó el año 2026, o
 * - Es diciembre de 2026 y el día actual de Argentina >= N.
 */
export function isDayUnlocked(day: number, preview: boolean = isPreviewMode()): boolean {
  if (preview) return true;
  const { year, month, day: currentDay } = getArgentinaDateParts();
  if (year > ADVENT_YEAR) return true;
  if (year < ADVENT_YEAR) return false;
  if (month > ADVENT_MONTH) return true;
  return month === ADVENT_MONTH && currentDay >= day;
}

/**
 * Devuelve true si hoy (en hora de Argentina) es exactamente ese día de diciembre de 2026.
 */
export function isTodayAdventDay(day: number): boolean {
  const { year, month, day: currentDay } = getArgentinaDateParts();
  return year === ADVENT_YEAR && month === ADVENT_MONTH && currentDay === day;
}

export interface CountdownRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isChristmas: boolean;
}

/**
 * Calcula cuánto falta para el 25 de diciembre de 2026 a las 00:00 hs (Argentina UTC-3).
 */
export function getTimeUntilChristmas(now: Date = new Date()): CountdownRemaining {
  const targetMs = new Date(`${ADVENT_YEAR}-12-25T00:00:00-03:00`).getTime();
  const diff = targetMs - now.getTime();

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isChristmas: true };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, isChristmas: false };
}

export interface Dec24Countdown {
  hours: number;
  minutes: number;
  seconds: number;
  isReached: boolean;
}

/**
 * Calcula horas, minutos y segundos restantes hasta el 24 de diciembre de 2026 a las 00:00:00 (Argentina UTC-3).
 */
export function getTimeUntilDec24(now: Date = new Date()): Dec24Countdown {
  const targetMs = new Date(`${ADVENT_YEAR}-12-24T00:00:00-03:00`).getTime();
  const diff = targetMs - now.getTime();

  if (diff <= 0) {
    return { hours: 0, minutes: 0, seconds: 0, isReached: true };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { hours, minutes, seconds, isReached: false };
}
