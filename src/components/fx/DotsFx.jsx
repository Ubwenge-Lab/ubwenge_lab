import Gate from './Gate.jsx';
import DotGrid from '../rb/DotGrid.jsx';

/** Sub-page heroes and the contact band: React Bits DotGrid in brass. */
export default function DotsFx() {
  return (
    <Gate>
      <DotGrid dotSize={3} gap={26} baseColor="#85692f" activeColor="#e9dcc0" proximity={140} shockRadius={260} shockStrength={4} swell={0.9} glow={0.4} fade={0.5} />
    </Gate>
  );
}
