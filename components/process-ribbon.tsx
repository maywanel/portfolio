'use client';

import { useEffect, useRef, useState } from 'react';
import { observeActivity } from './viewport-activity';

export function ProcessRibbon() {
  const ref = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    ref.current!.dataset.motionReady = 'true';
    return observeActivity(ref.current!, active => {
      ref.current?.setAttribute('data-motion-active', String(active));
    }, '0px');
  }, []);

  return <div ref={ref} className="stats-bar stats-process" data-paused={paused}>
    <p className="sr-only">Learn. Implement. Break. Fix.</p>
    <div className="process-window" aria-hidden="true">
      <div className="process-track">
        {[0, 1].map(copy => <div className="process-copy" key={copy}>
          {['Learn', 'Implement', 'Break', 'Fix'].map(word => <b key={word}>{word}<i>+</i></b>)}
        </div>)}
      </div>
    </div>
    <div className="shell process-caption"><span>How I work</span>
      <button type="button" aria-label={paused ? 'Play quote animation' : 'Pause quote animation'} onClick={() => setPaused(!paused)}>{paused ? 'Play' : 'Pause'}</button>
    </div>
  </div>;
}
