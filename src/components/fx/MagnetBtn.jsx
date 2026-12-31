import Gate from './Gate.jsx';
import Magnet from '../rb/Magnet.jsx';

export default function MagnetBtn({ href, className, children, ...rest }) {
  const a = <a href={href} className={className} {...rest}>{children}</a>;
  return <Gate fallback={a}><Magnet padding={90} magnetStrength={3}>{a}</Magnet></Gate>;
}
