import { Activity, ArrowUpRight, Clock, Droplet, HeartPulse, Info } from "lucide-react";

const riskFactors = [
  {
    title: "Time living with diabetes",
    description: "The longer someone has diabetes, the greater their chance of developing diabetic retinopathy.",
    icon: Clock,
  },
  {
    title: "High blood sugar",
    description: "Blood sugar that stays elevated over time can damage the small blood vessels in the retina.",
    icon: Droplet,
  },
  {
    title: "High blood pressure",
    description: "High blood pressure can further increase the risk of retinopathy in people living with diabetes.",
    icon: HeartPulse,
  },
  {
    title: "High cholesterol",
    description: "Elevated cholesterol alongside diabetes is another factor associated with greater risk.",
    icon: Activity,
  },
];

export function EducationRiskFactors() {
  return (
    <section id="education-risk-factors" className="panel education-intro education-risk" aria-labelledby="education-risk-title">
      <div className="education-intro-heading">
        <span className="dash-role">Understand your risk</span>
        <h2 id="education-risk-title">Risk factors for diabetic retinopathy</h2>
        <p>People with type 1 or type 2 diabetes can develop diabetic retinopathy. Several factors can increase the likelihood of retinal damage.</p>
      </div>

      <ul className="education-intro-facts education-risk-grid">
        {riskFactors.map(({ title, description, icon: Icon }) => (
          <li key={title}>
            <span className="education-fact-icon"><Icon aria-hidden="true" /></span>
            <div>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="education-symptom-note">
        <Info size={20} aria-hidden="true" />
        <div>
          <strong>Pregnancy and existing diabetes</strong>
          <p>For people who have type 1 or type 2 diabetes before pregnancy, retinal changes may progress more quickly during pregnancy. An eye care professional can recommend appropriate monitoring.</p>
        </div>
      </div>

      <p className="education-grade-note">Having a risk factor does not mean you have diabetic retinopathy. An eye examination is needed to assess retinal health.</p>

      <div className="education-grade-sources" aria-label="Education sources">
        <a className="text-link education-source" href="https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/diabetic-retinopathy" target="_blank" rel="noopener noreferrer">
          National Eye Institute <ArrowUpRight size={16} aria-hidden="true" />
        </a>
        <a className="text-link education-source" href="https://www.aao.org/education/clinical-statement/diabetic-retinopathy-ppp" target="_blank" rel="noopener noreferrer">
          American Academy of Ophthalmology <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
