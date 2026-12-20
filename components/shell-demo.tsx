'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { runShellDemo } from '@/lib/shell-demo';

export function ShellDemo() {
  const [command, setCommand] = useState('');
  const [entries, setEntries] = useState([{ command: 'echo hello | wc -c', output: '6\n' }]);
  const log = useRef<HTMLDivElement>(null);
  const controls = useRef<HTMLFieldSetElement>(null);
  useEffect(() => { controls.current!.disabled = false; }, []);
  useEffect(() => { if (log.current) log.current.scrollTop = log.current.scrollHeight; }, [entries]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const input = command.trim();
    if (!input) return;
    setEntries(previous => input === 'clear' ? [] : [...previous.slice(-29), { command: input, output: runShellDemo(input) }]);
    setCommand('');
  }

  return <figure className="project-art shell-art" aria-labelledby="shell-caption">
    <figcaption id="shell-caption" className="visual-caption">minishell <span>Interactive browser demo</span></figcaption>
    <div className="shell-session">
      <div className="terminal-titlebar">
        <span className="terminal-window-dots" aria-hidden="true"><i /><i /><i /></span>
        <span>minishell — /demo/minishell</span>
      </div>
      <div ref={log} className="shell-screen" tabIndex={0} role="region" aria-label="Terminal session">
      <p className="terminal-welcome">Type <code>help</code> for available commands.</p>
      <div className="shell-log" role="log" aria-label="Shell output" aria-live="polite">
        {entries.map((entry, index) => <div className="shell-entry" key={index}>
          <pre><code><span className="shell-prompt">$ </span>{entry.command}</code></pre>
          <pre className="shell-output"><samp>{entry.output}</samp></pre>
        </div>)}
      </div>
      <p className="terminal-location" aria-hidden="true">visitor@minishell <span>~/demo</span></p>
      <form onSubmit={submit}><fieldset ref={controls} className="shell-input" disabled>
        <label htmlFor="shell-command"><span aria-hidden="true">$</span><span className="sr-only">Shell command</span></label>
        <input id="shell-command" value={command} onChange={event => setCommand(event.target.value)} maxLength={512} placeholder="Enter a command" autoComplete="off" autoCapitalize="none" spellCheck={false} aria-describedby="shell-help" />
        <button type="submit">Run <span aria-hidden="true">↵</span></button>
      </fieldset></form>
      </div>
    </div>
    <p id="shell-help" className="visual-note">Try <code>ls</code>, <code>cat notes.txt</code>, or <code>echo hello | wc -c</code>. Use <code>clear</code> to reset the output.</p>
    <p className="visual-note">A browser simulation with a virtual workspace. The C implementation is linked in the project details.</p>
    <noscript><p className="visual-note">Enable JavaScript to enter commands. The example above remains readable.</p></noscript>
  </figure>;
}
