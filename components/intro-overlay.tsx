'use client';

import { useEffect, useRef, useState } from 'react';
import { IntroInitial } from './intro-initial';

const INTRO_SEEN_KEY = 'portfolio:intro-seen';

export function IntroOverlay() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        if (localStorage.getItem(INTRO_SEEN_KEY)) return;
        localStorage.setItem(INTRO_SEEN_KEY, 'true');
      } catch { /* Storage may be unavailable; the introduction remains skippable. */ }
      setShow(true);
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  return show ? <FirstVisitIntro /> : null;
}

function FirstVisitIntro() {
  const [removed, setRemoved] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const previousFocus = document.activeElement;
    const hero = document.querySelector<HTMLElement>('.hero');
    const header = document.querySelector<HTMLElement>('.home-header');
    if (hero) hero.dataset.entrance = 'waiting';
    if (header) header.dataset.entrance = 'waiting';
    const siblings = [...overlay.parentElement!.children].filter((el): el is HTMLElement => el instanceof HTMLElement && el !== overlay && el.tagName !== 'SCRIPT');
    const inertStates = siblings.map(el => el.inert);
    siblings.forEach(el => { el.inert = true; });
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    overlay.focus({ preventScroll: true });
    let autoTimer: ReturnType<typeof setTimeout> | undefined;
    let exitTimer: ReturnType<typeof setTimeout> | undefined;
    function logoVisible() {
      const logo = overlay!.querySelector<HTMLElement>('.intro-logo')!.getBoundingClientRect();
      if (!reduced.matches) {
        for (const initial of overlay!.querySelectorAll<HTMLElement>('.intro-initial')) {
          const svg = initial.querySelector('svg')!;
          const glyph = svg.getBoundingClientRect();
          const box = svg.viewBox.baseVal;
          initial.style.setProperty('--travel', `${logo.left + logo.width * box.x / 384 - glyph.left}px`);
          initial.style.setProperty('--rise', `${logo.top + logo.height * box.y / 256 - glyph.top}px`);
          initial.style.setProperty('--grow-x', String(logo.width * box.width / 384 / glyph.width));
          initial.style.setProperty('--grow-y', String(logo.height * box.height / 256 / glyph.height));
          svg.querySelector('animate')!.beginElement();
        }
        overlay!.dataset.signature = 'playing';
      }
      overlay!.dataset.phase = 'logo';
      autoTimer = setTimeout(reveal, reduced.matches ? 300 : 1250);
    }
    function restore() {
      document.body.style.overflow = previousOverflow;
      siblings.forEach((el, index) => { el.inert = inertStates[index]; });
    }
    function finish() {
      if (hero) hero.dataset.entrance = 'playing';
      if (header) header.dataset.entrance = 'playing';
      restore();
      setRemoved(true);
      document.getElementById('main')?.focus({ preventScroll: true });
    }
    function reveal() {
      if (exitTimer !== undefined) return;
      clearTimeout(logoTimer);
      clearTimeout(autoTimer);
      overlay!.dataset.leaving = 'true';
      exitTimer = setTimeout(finish, 240);
    }
    function keydown(event: KeyboardEvent) {
      if (['Escape', 'Enter', ' '].includes(event.key)) {
        event.preventDefault();
        reveal();
      } else if (event.key === 'Tab') {
        event.preventDefault();
        overlay!.focus();
      }
    }
    const logoTimer = setTimeout(logoVisible, 750);
    window.addEventListener('click', reveal);
    window.addEventListener('keydown', keydown);
    return () => {
      clearTimeout(logoTimer);
      clearTimeout(autoTimer);
      clearTimeout(exitTimer);
      window.removeEventListener('click', reveal);
      window.removeEventListener('keydown', keydown);
      if (hero?.dataset.entrance === 'waiting') delete hero.dataset.entrance;
      if (header?.dataset.entrance === 'waiting') delete header.dataset.entrance;
      restore();
      if (overlay.contains(document.activeElement) && previousFocus instanceof HTMLElement) previousFocus.focus({ preventScroll: true });
    };
  }, [removed]);

  if (removed) return null;
  return <div ref={overlayRef} className="intro-overlay" data-phase="name" role="dialog" tabIndex={-1} aria-describedby="intro-instructions" aria-modal="true" aria-label="Welcome to Mohamed El Messaadi’s portfolio">
    <div className="intro-surface">
    <div className="intro-center" aria-hidden="true">
      <p className="intro-name"><IntroInitial letter="M" /><span className="intro-tail">ohamed</span>{' '}<span className="intro-surname"><IntroInitial letter="E" /><span className="intro-tail">l Messaadi</span></span></p>
      {/* Use the original local logo, including its gold accent. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="intro-logo" src="/mylogo.png" alt="" width="1536" height="1024" loading="eager" />
    </div>
    <span id="intro-instructions" className="intro-instructions">The portfolio opens automatically. Click or press Enter, Space, or Escape to skip the intro.</span>
    </div>
    <noscript><style>{`.intro-overlay { display: none !important; } body { overflow: auto !important; }`}</style></noscript>
  </div>;
}
