'use client';
import { useEffect } from 'react';

export default function InteractionEffects() {
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const glow = document.createElement('div');
    glow.className = 'cursor-glow';
    document.body.appendChild(glow);
    let raf = 0;
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      });
    };
    window.addEventListener('mousemove', onMove);

    // Delegated so cards re-rendered by the project filters still tilt.
    let tilted: HTMLElement | null = null;
    const onTilt = (e: MouseEvent) => {
      const card = (e.target as Element).closest<HTMLElement>('.flagship-card');
      if (tilted && tilted !== card) tilted.style.transform = '';
      tilted = card;
      if (!card) return;
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-py * 5).toFixed(2)}deg) rotateY(${(px * 5).toFixed(2)}deg) translateY(-3px)`;
    };
    if (!reduce) document.addEventListener('mousemove', onTilt);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mousemove', onTilt);
      cancelAnimationFrame(raf);
      glow.remove();
    };
  }, []);

  return null;
}
