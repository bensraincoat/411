import { ArrowUpRight, Eye, HeartPulse, Search } from "lucide-react";

export function EducationIntroduction() {
  return (
    <section className="panel education-intro" aria-labelledby="education-intro-title">
      <div className="education-intro-heading">
        <span className="dash-role">The basics</span>
        <h2 id="education-intro-title">What is diabetic retinopathy?</h2>
        <p>
          Diabetic retinopathy (DR) is an eye condition that develops when diabetes
          damages the small blood vessels in the retina. These changes can gradually
          affect vision, but early detection and appropriate care can help protect your eyesight.
        </p>
      </div>

      <ul className="education-intro-facts">
        <li>
          <span className="education-fact-icon"><Eye aria-hidden="true" /></span>
          <div>
            <h3>Your retina</h3>
            <p>The light-sensing tissue at the back of your eye helps you see.</p>
          </div>
        </li>
        <li>
          <span className="education-fact-icon"><HeartPulse aria-hidden="true" /></span>
          <div>
            <h3>What changes</h3>
            <p>Damaged retinal blood vessels may leak or bleed, affecting how well you see.</p>
          </div>
        </li>
        <li>
          <span className="education-fact-icon"><Search aria-hidden="true" /></span>
          <div>
            <h3>Why early detection matters</h3>
            <p>Retinal damage can develop before you notice a change in your vision.</p>
          </div>
        </li>
      </ul>

      <a
        className="text-link education-source"
        href="https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/diabetic-retinopathy"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Read more at the National Eye Institute (opens in a new tab)"
      >
        Source: National Eye Institute <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    </section>
  );
}
