import { useState } from "react";
import { ArrowUpRight, Eye, ShieldCheck } from "lucide-react";
import type { Grade } from "../api/types";
import { EDUCATION_GRADES } from "../data/educationGrades";
import { EducationRetinaIllustration } from "./EducationRetinaIllustration";

export function EducationGradeExplorer() {
  const [grade, setGrade] = useState<Grade>(0);
  const selected = EDUCATION_GRADES[grade];

  return (
    <section id="education-dr-stages" className="panel education-intro education-stages" aria-labelledby="education-stages-title">
      <div className="education-intro-heading">
        <span className="dash-role">Explore the classifications</span>
        <h2 id="education-stages-title">Understanding DR stages</h2>
        <p>Select a grade to learn what each classification means.</p>
      </div>

      <div className="education-grade-selector" role="group" aria-label="Choose a grade to explore">
        {Object.values(EDUCATION_GRADES).map((item) => (
          <button
            key={item.grade}
            type="button"
            className={`education-grade-choice grade-${item.grade}`}
            aria-pressed={grade === item.grade}
            onClick={() => setGrade(item.grade)}
          >
            <span className="education-grade-number">{item.grade}</span>
            <span className="education-grade-label">{item.label}</span>
          </button>
        ))}
      </div>

      <div className="education-grade-detail" aria-live="polite" aria-atomic="true">
        <EducationRetinaIllustration grade={selected.grade} />
        <div className="education-grade-copy">
          <span className={`grade grade-${selected.grade}`}>Grade {selected.grade} · {selected.label}</span>
          <h3>{selected.fullName}</h3>
          <p>{selected.summary}</p>
          <div className="education-grade-facts">
            <div className="education-grade-fact">
              <h4><Eye size={17} aria-hidden="true" /> What happens in the retina</h4>
              <p>{selected.retinalChanges}</p>
            </div>
            <div className="education-grade-fact">
              <h4><ShieldCheck size={17} aria-hidden="true" /> Why it matters</h4>
              <p>{selected.whyItMatters}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="education-grade-guidance">
        <p><strong>NPDR</strong> means nonproliferative diabetic retinopathy. <strong>PDR</strong> means proliferative diabetic retinopathy, where abnormal new blood vessels develop.</p>
        <p>These are educational classifications, not your screening result or a diagnosis.</p>
      </div>
      <div className="education-grade-sources" aria-label="Education sources">
        <a
          className="text-link education-source"
          href="https://www.aao.org/young-ophthalmologists/yo-info/article/how-to-classify-diabetic-eye"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Read about classification at the American Academy of Ophthalmology (opens in a new tab)"
        >
          American Academy of Ophthalmology <ArrowUpRight size={16} aria-hidden="true" />
        </a>
        <a
          className="text-link education-source"
          href="https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/diabetic-retinopathy"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Read about diabetic retinopathy at the National Eye Institute (opens in a new tab)"
        >
          National Eye Institute <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
