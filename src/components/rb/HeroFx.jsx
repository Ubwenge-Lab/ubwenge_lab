import { useEffect, useState } from 'react';
import LightRays from './LightRays.jsx';

// Hero light. React Bits LightRays (WebGL2), brass on deep forest. Mounted only on wide, fine-pointer
// screens (client:media), after first paint, and unmounted again when motion is paused.
export default function HeroFx() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const d = document.documentElement;
    const sync = () => setOn(d.dataset.motion !== 'off');
    const start = () => { sync(); };
    const idle = window.requestIdleCallback ? window.requestIdleCallback(start, { timeout: 1500 }) : setTimeout(start, 400);
    window.addEventListener('evuze:motion', sync);
    return () => { window.removeEventListener('evuze:motion', sync); window.cancelIdleCallback ? window.cancelIdleCallback(idle) : clearTimeout(idle); };
  }, []);
  if (!on) return null;
  return (
    <div className="hero__rays" aria-hidden="true">
      <LightRays
        raysOrigin="top-center"
        raysColor="#E3BE6C"
        raysSpeed={0.7}
        lightSpread={0.8}
        rayLength={3.4}
        rayDensity={1.7}
        raySharpness={0.85}
        glow={0.5}
        haze={0}
        intensity={1.25}
        followMouse
        mouseInfluence={0.12}
        cursorShadow
        clickPulse
        maxDevicePixelRatio={1.5}
      />
    </div>
  );
}
