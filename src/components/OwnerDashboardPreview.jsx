import { useLang } from "../i18n/LangContext.jsx";
import Reveal from "./Reveal/Reveal.jsx";
import "./OwnerDashboardPreview.css";

const spaces = ["occupied", "available", "reserved", "available", "occupied", "available", "reserved", "occupied", "available", "available", "occupied", "reserved"];

export default function OwnerDashboardPreview() {
  const { t, isRTL } = useLang();
  const d = t.ownerOverview.dashboard;

  return (
    <section className="owner-dashboard" dir={isRTL ? "rtl" : "ltr"} aria-labelledby="owner-dashboard-title">
      <div className="container owner-dashboard__grid">
        <Reveal className="owner-dashboard__intro" variant={isRTL ? "right" : "left"}>
          <span className="owner-kicker">{d.eyebrow}</span>
          <h2 id="owner-dashboard-title">{d.title}</h2>
          <p>{d.description}</p>
          <div className="owner-dashboard__legend">
            <span><i className="is-available" />{d.available}</span>
            <span><i className="is-occupied" />{d.occupied}</span>
            <span><i className="is-reserved" />{d.reserved}</span>
          </div>
        </Reveal>

        <Reveal className="owner-dashboard__window" variant="zoom" delay={120}>
          <div className="owner-dashboard__topbar">
            <div className="owner-dashboard__brand"><b>P</b><span>Parky <small>{d.overview}</small></span></div>
            <span className="owner-dashboard__demo">DEMO</span>
          </div>
          <div className="owner-dashboard__stats">
            <article><small>{d.occupancy}</small><strong>78%</strong><span className="owner-dashboard__meter"><i /></span></article>
            <article><small>{d.bookings}</small><strong>12</strong><span className="owner-dashboard__stat-note">+3 today</span></article>
            <article><small>{d.floors}</small><strong>02</strong><span className="owner-dashboard__stat-note">A · B</span></article>
          </div>
          <div className="owner-dashboard__content">
            <article className="owner-dashboard__garage">
              <div className="owner-dashboard__panel-head"><b>{d.layout}</b><span>Floor A</span></div>
              <div className="owner-dashboard__spaces" aria-label={d.layout}>
                {spaces.map((state, index) => <span key={index} className={`space space--${state}`} aria-label={d[state]}>{String(index + 1).padStart(2, "0")}</span>)}
              </div>
            </article>
            <article className="owner-dashboard__bookings">
              <div className="owner-dashboard__panel-head"><b>{d.recent}</b><span>•••</span></div>
              <div className="owner-dashboard__booking"><i>01</i><span>{d.bookingOne}<small>09:30 AM</small></span><b>{d.confirmed}</b></div>
              <div className="owner-dashboard__booking"><i>02</i><span>{d.bookingTwo}<small>10:15 AM</small></span><b className="is-pending">{d.pending}</b></div>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
