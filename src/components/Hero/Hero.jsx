import { Link } from "react-router-dom";
import { useLang } from "../../i18n/LangContext.jsx";
import "./Hero.css";

/* ---------- small inline icons ---------- */
const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" };

const IconGarage = () => (
  <svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true" {...stroke}>
    <path d="M3 13 16 5l13 8v14H3z" />
    <path d="M8 27V16h16v11" />
    <path d="M8 20h16M8 24h16" />
  </svg>
);
const IconManage = () => (
  <svg viewBox="0 0 40 40" width="34" height="34" aria-hidden="true" {...stroke}>
    <rect x="5" y="9" width="30" height="22" rx="4" />
    <path d="M5 16h30" />
    <circle cx="13" cy="24" r="3" />
    <circle cx="27" cy="24" r="3" />
    <path d="M17 24h6" />
  </svg>
);
const IconShield = () => (
  <svg viewBox="0 0 40 40" width="34" height="34" aria-hidden="true" {...stroke}>
    <path d="M20 5 8 10v9c0 8 5 13 12 16 7-3 12-8 12-16v-9z" />
    <path d="m14.5 20 4 4 7-8" />
  </svg>
);
const IconSupport = () => (
  <svg viewBox="0 0 40 40" width="34" height="34" aria-hidden="true" {...stroke}>
    <path d="M8 23v-4a12 12 0 0 1 24 0v4" />
    <rect x="5" y="22" width="6" height="9" rx="3" />
    <rect x="29" y="22" width="6" height="9" rx="3" />
    <path d="M32 31c0 3-3 5-8 5" />
    <circle cx="20" cy="19" r="1.2" />
    <circle cx="15.5" cy="19" r="1.2" />
    <circle cx="24.5" cy="19" r="1.2" />
  </svg>
);
const IconGrowth = () => (
  <svg viewBox="0 0 40 40" width="34" height="34" aria-hidden="true" {...stroke}>
    <path d="M7 33h26" />
    <path d="M10 33V25M17 33V20M24 33V23M31 33V13" />
    <path d="m9 17 8-6 6 4 9-9" />
    <path d="M26 6h6v6" />
  </svg>
);
const FEATURE_ICONS = [IconManage, IconShield, IconSupport, IconGrowth];


export default function Hero() {
  const { t, isRTL } = useLang();
  const h = t.hero;

  return (
    <section className={`hero ${isRTL ? "hero--rtl" : "hero--ltr"}`} id="home">
      <div className="hero__bg" aria-hidden="true">
        <picture className="hero__picture">
          <source
            media="(max-width: 960px)"
            srcSet={isRTL ? "/hero-design-ar.webp" : "/hero-design-en.webp"}
          />
          <img
            className="hero__photo"
            src={isRTL ? "/hero-design-ar.webp" : "/hero-design-en.webp"}
            alt=""
          />
        </picture>
      </div>
      <div className="hero__shade" aria-hidden="true" />

      <div className="hero__inner">
        {/* ---- copy (owner-focused) ---- */}
        <div className="hero__content">
          <div className="hero__eyebrow"><IconGarage />{h.eyebrow}</div>

          <h1>
            <span className="hero__line">{h.titleA}</span>
            <span className="hero__line">{h.titleB}<em>{h.titleEm}</em>{h.titleC}</span>
          </h1>

          <p className="hero__text">{h.textLead}<b>Parky</b>{h.text}</p>

          <span className="hero__swoosh" aria-hidden="true" />

          <ul className="hero__features">
            {h.features.map((f, i) => {
              const Icon = FEATURE_ICONS[i];
              return (
                <li key={i} style={{ animationDelay: `${0.45 + i * 0.08}s` }}>
                  <Icon />
                  <span>{f.t}<br />{f.s}</span>
                </li>
              );
            })}
          </ul>

          <div className="hero__cta">
            <Link to={{ pathname: "/", hash: "#how" }} className="hero__btn hero__btn--primary">
              {h.primary}
            </Link>
            <Link to="/partner" className="hero__btn hero__btn--ghost">
              {h.secondary}
            </Link>
          </div>
        </div>

      </div>

    </section>
  );
}
