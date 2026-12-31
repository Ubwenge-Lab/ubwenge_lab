import Gate from './Gate.jsx';
import { ScrollVelocity } from '../rb/ScrollVelocity.jsx';

/** Under the hero: words drift faster as you scroll. Static row when motion is off. */
export default function Velocity({ texts }) {
  return (
    <Gate fallback={<ul className="strip-static">{texts.map((t) => <li key={t}>{t}</li>)}</ul>}>
      <ScrollVelocity texts={[texts.join(' · ')]} velocity={60} numCopies={4} separator=" · " parallaxClassName="vel" scrollerClassName="vel-scroller" outline draggable={false} />
    </Gate>
  );
}
