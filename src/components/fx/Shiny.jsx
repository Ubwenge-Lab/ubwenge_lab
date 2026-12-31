import Gate from './Gate.jsx';
import ShinyText from '../rb/ShinyText.jsx';

export default function Shiny({ text }) {
  return (
    <Gate fallback={<span style={{ color: '#e9dcc0' }}>{text}</span>}>
      <ShinyText text={text} color="#e9dcc0" shineColor="#ffffff" speed={3} delay={1} shineWidth={50} />
    </Gate>
  );
}
