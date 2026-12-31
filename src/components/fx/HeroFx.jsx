import Gate from './Gate.jsx';
import Aurora from '../rb/Aurora.jsx';

/** Home hero background: React Bits Aurora in the forest / brass family. */
export default function HeroFx() {
  return (
    <Gate>
      <Aurora colorStops={['#1f5d4c', '#2f8a6f', '#b08a3e']} amplitude={1.1} blend={0.6} height={0.7} glow={0.7} brightness={0.9} speed={0.6} mouseInteraction />
    </Gate>
  );
}
