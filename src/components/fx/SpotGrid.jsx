import SpotlightCard from '../rb/SpotlightCard.jsx';

/** Feature cards with React Bits SpotlightCard (light theme, forest glow). Items: { title, text, chip? }. */
export default function SpotGrid({ items, cols = 2, numbered = false }) {
  return (
    <ul className={`cards cards--${cols}${numbered ? ' numbered' : ''}`}>
      {items.map((it, i) => (
        <li key={it.title}>
          <SpotlightCard theme="light" spotlightColor="#1f5d4c" intensity={0.22} className="spot-card" style={{ '--surface': '#fffdf9' }}>
            <div className="card-top"><h3>{it.title}</h3>{it.chip && <span className={`chip chip--${it.chip.toLowerCase().replace(/ /g, '-')}`}>{it.chip}</span>}</div>
            <p>{it.text}</p>
          </SpotlightCard>
        </li>
      ))}
    </ul>
  );
}
