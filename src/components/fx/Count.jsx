import Gate from './Gate.jsx';
import CountUp from '../rb/CountUp.jsx';

export default function Count({ to, className }) {
  return (
    <Gate fallback={<span className={className}>{to}</span>}>
      <CountUp to={to} from={0} duration={1.6} className={className} />
    </Gate>
  );
}
