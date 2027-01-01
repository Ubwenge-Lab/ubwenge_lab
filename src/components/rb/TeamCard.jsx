import SpotlightCard from './SpotlightCard.jsx';

// One team card. React Bits SpotlightCard gives the brass pointer light on wide, fine-pointer screens.
// Rendered on the server for everyone; only hydrated where the spotlight can be used.
export default function TeamCard({ name, role, initials, email, linkedin }) {
  return (
    <SpotlightCard theme="light" spotlightColor="#B08A3E" intensity={0.5} className="tcard" style={{ '--spotlight-card-surface': '#FFFDF9', '--spotlight-card-border': '#E6E1D6', padding: 0 }}>
      <div className="tcard__in">
        <span className="tcard__mono" aria-hidden="true">{initials}</span>
        <h3 className="tcard__name">{name}</h3>
        <p className="tcard__role">{role}</p>
        <div className="tcard__links">
          {email && <a href={`mailto:${email}`} aria-label={`Email ${name}`}><svg className="ic" aria-hidden="true"><use href="#i-mail" /></svg></a>}
          {linkedin && <a href={linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${name} on LinkedIn`}><svg className="ic" aria-hidden="true"><use href="#i-in" /></svg></a>}
        </div>
      </div>
    </SpotlightCard>
  );
}
