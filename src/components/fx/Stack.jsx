import { useEffect } from 'react';
import Gate from './Gate.jsx';
import ScrollStack, { ScrollStackItem } from '../rb/ScrollStack.jsx';

/** The three portals, stacking as you scroll: React Bits ScrollStack (window scroll, no smooth-scroll takeover). */
const Phone = () => (
  <div className="phone" aria-hidden="true">
    <div className="phone-body"><div className="phone-notch" />
      <div className="ph-screen">
        <p className="ph-title">Your order</p>
        <ol className="ph-steps"><li className="done">Placed</li><li className="done">Accepted</li><li className="done">Being prepared</li><li className="now">Ready for pickup</li><li>Collected</li></ol>
        <div className="ph-note">Pay cash at Sample Pharmacy A.</div>
      </div>
    </div>
  </div>
);
const Rows = ({ title, rows, bar }) => (
  <div className="browser" aria-hidden="true"><div className="browser-body">
    <div className="browser-bar"><i /><i /><i /><span>{bar}</span></div>
    <div className="browser-pane"><p className="ph-title">{title}</p>
      <ul className="ph-list">{rows.map((r) => (<li key={r[0]}><div><strong>{r[0]}</strong><small>{r[1]}</small></div><span className={`ph-tag ph-tag--${r[3]}`}>{r[2]}</span></li>))}</ul>
    </div>
  </div></div>
);
const PHARM = [['Amoxicillin 500 mg', 'Prescription needed', 'In stock', 'in'], ['Paracetamol 500 mg', 'No prescription', 'In stock', 'in'], ['Oral rehydration salts', 'No prescription', 'Low', 'low'], ['Cough syrup', 'No prescription', 'Out', 'none']];
const HOSP = [['09:00 · General check-up', 'Sample Patient · Dr Sample', 'Arrived', 'in'], ['09:30 · Follow-up visit', 'Sample Patient · Dr Sample', 'In triage', ''], ['10:00 · Video visit', 'Sample Patient · Dr Sample', 'Booked', '']];

function Live() {
  useEffect(() => {
    document.documentElement.classList.add('rb-stack');
    return () => document.documentElement.classList.remove('rb-stack');
  }, []);
  return (
      <ScrollStack useWindowScroll smoothScroll={false} itemDistance={80} itemStackDistance={22} stackPosition="14%" baseScale={0.9} itemScale={0.03} dimAmount={0.25} holdDistance={160} className="portal-stack">
        <ScrollStackItem itemClassName="portal portal--1">
          <div className="portal-copy"><span className="door-n">01</span><h3>Patient app</h3><p>Search, order, remind.</p><span className="chip chip--beta">Beta</span></div><Phone />
        </ScrollStackItem>
        <ScrollStackItem itemClassName="portal portal--2">
          <div className="portal-copy"><span className="door-n">02</span><h3>Pharmacy portal</h3><p>Honest stock. Orders prepared.</p><span className="chip chip--staging">Staging</span></div><Rows title="Stock · Sample Pharmacy A" bar="Pharmacy portal" rows={PHARM} />
        </ScrollStackItem>
        <ScrollStackItem itemClassName="portal portal--3">
          <div className="portal-copy"><span className="door-n">03</span><h3>Hospital portal</h3><p>The day’s appointments, checked in.</p><span className="chip chip--staging">Staging</span></div><Rows title="Appointments · Sample hospital" bar="Hospital portal" rows={HOSP} />
        </ScrollStackItem>
      </ScrollStack>
  );
}

export default function Stack() {
  return <Gate><Live /></Gate>;
}
