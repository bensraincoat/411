import { ArrowUpRight, BookOpen, CircleDot, Eye, Info, TriangleAlert } from "lucide-react";

const symptoms = [
  {
    title: "Blurred vision",
    description: "Details may appear less sharp or harder to focus on.",
    icon: Eye,
  },
  {
    title: "Difficulty seeing clearly",
    description: "Reading or seeing distant objects may become more difficult.",
    icon: BookOpen,
  },
  {
    title: "Floaters or dark spots",
    description: "Moving spots or streaks may appear in your field of vision.",
    icon: CircleDot,
  },
];

export function EducationSymptoms() {
  return (
    <section id="education-symptoms" className="panel education-intro education-symptoms" aria-labelledby="education-symptoms-title">
      <div className="education-intro-heading">
        <span className="dash-role">Know the signs</span>
        <h2 id="education-symptoms-title">Signs and symptoms</h2>
        <p>Vision changes can occur as diabetic retinopathy progresses. Symptoms alone cannot confirm the condition or its severity.</p>
      </div>

      <div className="education-symptom-note">
        <Info size={20} aria-hidden="true" />
        <div>
          <strong>You may not notice any symptoms at first.</strong>
          <p>Early diabetic retinopathy can affect the retina before vision changes become noticeable. Regular eye examinations are important even when your vision seems normal.</p>
        </div>
      </div>

      <ul className="education-intro-facts">
        {symptoms.map(({ title, description, icon: Icon }) => (
          <li key={title}>
            <span className="education-fact-icon"><Icon aria-hidden="true" /></span>
            <div>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </li>
        ))}
      </ul>

      <aside className="education-urgent-note" aria-labelledby="education-urgent-title">
        <TriangleAlert size={21} aria-hidden="true" />
        <div>
          <h3 id="education-urgent-title">When to seek immediate eye care</h3>
          <p>Sudden vision loss, a sudden increase in floaters, new flashes of light, or a dark curtain across your vision may indicate a serious eye problem. Contact an eye doctor immediately or go to an emergency department. Do not wait for a screening result.</p>
        </div>
      </aside>

      <div className="education-grade-sources" aria-label="Education sources">
        <a className="text-link education-source" href="https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/diabetic-retinopathy" target="_blank" rel="noopener noreferrer">
          NEI: Diabetic retinopathy <ArrowUpRight size={16} aria-hidden="true" />
        </a>
        <a className="text-link education-source" href="https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/retinal-detachment" target="_blank" rel="noopener noreferrer">
          NEI: Retinal detachment <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
