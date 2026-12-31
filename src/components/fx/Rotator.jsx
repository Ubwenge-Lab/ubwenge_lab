import Gate from './Gate.jsx';
import RotatingText from '../rb/RotatingText.jsx';

export default function Rotator({ texts }) {
  return (
    <Gate fallback={<span className="rot-fallback">{texts[0]}</span>}>
      <RotatingText texts={texts} rotationInterval={2200} splitBy="words" animatePresenceMode="popLayout" mainClassName="rot-main" elementLevelClassName="rot-el" transition={{ type: 'spring', damping: 26, stiffness: 300 }} />
    </Gate>
  );
}
