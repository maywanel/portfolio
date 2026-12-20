import { toolkit } from '@/lib/portfolio';
import { Reveal } from './motion';

export function Capabilities() {
  return <section id="skills" className="shell section-pad section-anchor" aria-labelledby="skills-title">
    <Reveal className="section-heading editorial-heading"><h2 id="skills-title">Languages<br /><span className="muted-heading">&amp; tools.</span></h2><p>Used across the server, shell, graphics, and application projects above.</p></Reveal>
    <dl className="skills-list">
      {toolkit.map(group => <div className="skill-row" key={group.name}>
        <dt>{group.name}</dt><dd><ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul></dd>
      </div>)}
    </dl>
  </section>;
}
