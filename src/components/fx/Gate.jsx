import { useEffect, useState } from 'react';

/** Renders `children` only while decorative motion is on (see "Pause motion"); otherwise the designed static `fallback`. */
export default function Gate({ children, fallback = null }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = document.documentElement;
    const read = () => setOn(el.dataset.motion === 'on');
    read();
    const mo = new MutationObserver(read);
    mo.observe(el, { attributes: true, attributeFilter: ['data-motion'] });
    return () => mo.disconnect();
  }, []);
  return on ? children : fallback;
}
