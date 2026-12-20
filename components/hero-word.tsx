'use client';

import { useEffect, useRef } from 'react';
import { observeActivity } from './viewport-activity';

export function HeroWord({ children, className }: { children: string; className: string }) {
  const word = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const fine = matchMedia('(hover: hover) and (pointer: fine)');
    let active = false;
    let version = 0;
    let dispose: (() => void) | undefined;
    const sync = () => {
      const current = ++version;
      dispose?.(); dispose = undefined;
      if (!active || !fine.matches) return;
      void import('./hero-particles').then(({ attachHeroParticles }) => {
        if (current === version) dispose = attachHeroParticles(word.current!, canvas.current!);
      }).catch(() => { /* Static text remains visible if the enhancement cannot load. */ });
    };
    const stop = observeActivity(word.current!, enabled => { active = enabled; sync(); }, '0px');
    fine.addEventListener('change', sync);
    return () => { stop(); version++; dispose?.(); fine.removeEventListener('change', sync); };
  }, []);
  return <div ref={word} className={`hero-display ${className}`}>
    <span className="hero-word-text">{children}</span>
    <canvas ref={canvas} className="hero-word-particles" aria-hidden="true" />
  </div>;
}
