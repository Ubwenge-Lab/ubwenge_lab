import Gate from './Gate.jsx';
import TiltedCard from '../rb/TiltedCard.jsx';

/** Team portrait art with React Bits TiltedCard (tilt, glare, shadow). Static picture when motion is off. */
export default function Tilt({ src, alt, name, role }) {
  const art = (
    <div className="team-art">
      <img src={src} alt={alt} width="300" height="380" loading="lazy" />
    </div>
  );
  return (
    <Gate fallback={art}>
      <div className="tilt-box"><TiltedCard imageSrc={src} altText={alt} containerHeight="100%" containerWidth="100%" imageHeight="100%" imageWidth="100%" rotateAmplitude={10} scaleOnHover={1.04} glare={0.35} glareColor="#e9dcc0" shadow={0.4} showTooltip={false} flipOnClick={false} radius={22} gyroscope={false} intro={false} /></div>
    </Gate>
  );
}
