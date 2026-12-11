import React from 'react';

interface Flake {
  id: number;
  left: string;
  size: string;
  duration: string;
  delay: string;
  symbol: string;
  color: string;
}

const FLAKES: Flake[] = [
  { id: 1, left: '4%', size: '14px', duration: '13s', delay: '0s', symbol: '❄', color: '#D8C7A8' },
  { id: 2, left: '12%', size: '11px', duration: '16s', delay: '2s', symbol: '✦', color: '#E5A93C' },
  { id: 3, left: '21%', size: '16px', duration: '14s', delay: '4.5s', symbol: '❄', color: '#D0BE9F' },
  { id: 4, left: '31%', size: '10px', duration: '18s', delay: '1s', symbol: '•', color: '#C82828' },
  { id: 5, left: '40%', size: '15px', duration: '15s', delay: '6s', symbol: '❄', color: '#D8C7A8' },
  { id: 6, left: '51%', size: '12px', duration: '12s', delay: '3s', symbol: '✦', color: '#E5A93C' },
  { id: 7, left: '61%', size: '16px', duration: '17s', delay: '7.5s', symbol: '❄', color: '#D0BE9F' },
  { id: 8, left: '70%', size: '11px', duration: '14s', delay: '0.8s', symbol: '✦', color: '#2B6E44' },
  { id: 9, left: '80%', size: '15px', duration: '16s', delay: '5s', symbol: '❄', color: '#D8C7A8' },
  { id: 10, left: '89%', size: '12px', duration: '13.5s', delay: '2.5s', symbol: '✦', color: '#E5A93C' },
  { id: 11, left: '95%', size: '14px', duration: '19s', delay: '8s', symbol: '❄', color: '#D0BE9F' },
];

export const Snowfall: React.FC = () => {
  return (
    <div aria-hidden="true" className="fixed inset-0 pointer-events-none overflow-hidden z-[5]">
      {FLAKES.map((flake) => (
        <span
          key={flake.id}
          className="snowflake select-none"
          style={{
            left: flake.left,
            fontSize: flake.size,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
            color: flake.color,
          }}
        >
          {flake.symbol}
        </span>
      ))}
    </div>
  );
};
