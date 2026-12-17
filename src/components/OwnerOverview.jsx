import { useState } from "react";
import { useLang } from "../i18n/LangContext.jsx";
import Reveal from "./Reveal/Reveal.jsx";
import OwnerDashboardPreview from "./OwnerDashboardPreview.jsx";
import "./OwnerOverview.css";

const FEATURE_ICONS = [
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 20h18M5 20V8l7-4 7 4v12M9 20v-6h6v6M8 10h.01M16 10h.01"/><path d="M3 8h18"/></svg>,
  <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M7 8h10M7 12h6M7 16h4M17 13v4"/></svg>,
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 4.5 6v5.5c0 4.5 3 7.5 7.5 9.5 4.5-2 7.5-5 7.5-9.5V6L12 3Z"/><path d="m9 12 2 2 4-4"/></svg>,
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19V5m0 14h16M7 15l4-4 3 2 5-6"/><path d="M16 7h3v3"/></svg>,
];

const STEP_ICONS = [
  <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 39h32M12 39V15l12-7 12 7v24M19 39V27h10v12M18 19h.1M30 19h.1"/><path d="M7 15h34"/></svg>,
  <svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="21" cy="17" r="8"/><path d="M7 40c1-8 6-12 14-12 4 0 7 1 9 4M32 17l4 4 7-9"/></svg>,
  <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 5 9 11v11c0 10 6 16 15 21 9-5 15-11 15-21V11L24 5Z"/><path d="m17 24 5 5 10-11"/></svg>,
  <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M5 35h38M9 35V18h30v17M15 18v-6h18v6M14 26h.1M24 26h.1M34 26h.1"/><path d="M18 35v-6h12v6"/></svg>,
];

export default function OwnerOverview() {
  const { t, isRTL } = useLang();
  const o = t.ownerOverview;
  const [activeStep, setActiveStep] = useState(0);

  return (
    <>
      <section className="owner-intro" id="features" dir={isRTL ? "rtl" : "ltr"}>
        <div className="owner-intro__ambient" aria-hidden="true" />
        <div className="container owner-intro__container">
          <Reveal className="owner-intro__heading">
            <span className="owner-kicker">{o.eyebrow}</span>
            <h2>{o.title} <em>{o.accent}</em></h2>
            <p>{o.description}</p>
          </Reveal>
          <div className="owner-cards">
            {o.cards.map((card, i) => (
              <Reveal as="article" className="owner-card" key={card.title} delay={i * 100}>
                <span className="owner-card__number">0{i + 1}</span>
                <span className="owner-card__icon">{FEATURE_ICONS[i]}</span>
                <span className="owner-card__shine" aria-hidden="true" />
                <h3>{card.title}</h3>
                <p>{card.text}</p>
                <span className="owner-card__bottom-line" aria-hidden="true" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <OwnerDashboardPreview />

      <section className="owner-steps" id="how" dir={isRTL ? "rtl" : "ltr"}>
        <div className="owner-steps__photo" aria-hidden="true" />
        <div className="owner-steps__veil" aria-hidden="true" />
        <div className="container owner-steps__inner">
          <Reveal className="owner-steps__heading" variant={isRTL ? "left" : "right"}>
            <span className="owner-kicker">{o.stepsEyebrow}</span>
            <h2>{o.stepsTitle}</h2>
            <p>{o.stepsDescription}</p>
            <div className="owner-steps__progress" aria-label={`${activeStep + 1} / ${o.steps.length}`}>
              <span style={{ width: `${((activeStep + 1) / o.steps.length) * 100}%` }} />
            </div>
            <small className="owner-steps__progress-label">{String(activeStep + 1).padStart(2, "0")} / {String(o.steps.length).padStart(2, "0")}</small>
          </Reveal>

          <div className="owner-steps__list" role="list">
            {o.steps.map((step, i) => (
              <Reveal as="div" key={step.title} delay={i * 100}>
                <button
                  type="button"
                  className={`owner-step-card${activeStep === i ? " is-active" : ""}`}
                  onClick={() => setActiveStep(i)}
                  aria-pressed={activeStep === i}
                >
                  <span className="owner-step-card__number">0{i + 1}</span>
                  <span className="owner-step-card__icon">{STEP_ICONS[i]}</span>
                  <span className="owner-step-card__copy"><strong>{step.title}</strong><small>{step.text}</small></span>
                  <span className="owner-step-card__arrow" aria-hidden="true">{isRTL ? "←" : "→"}</span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="owner-steps__light-trail" aria-hidden="true" />
      </section>
    </>
  );
}
