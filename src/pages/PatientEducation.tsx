import { BookOpen, Info, Layers, ShieldCheck } from "lucide-react";
import { AppShell } from "../components/AppShell";
import { EducationIntroduction } from "../components/EducationIntroduction";
import { EducationGradeExplorer } from "../components/EducationGradeExplorer";
import { EducationSymptoms } from "../components/EducationSymptoms";
import { EducationRiskFactors } from "../components/EducationRiskFactors";
import { EducationTabs } from "../components/EducationTabs";
import "./PatientEducation.css";

export function PatientEducation() {
  return (
    <AppShell>
      <main className="portal-shell dash patient-education" aria-labelledby="education-title">
        <header className="dash-head education-heading">
          <div>
            <span className="dash-role">Patient portal · Learn</span>
            <h1 id="education-title">Patient education</h1>
            <p>Understand your eye health, one step at a time.</p>
          </div>
        </header>

        <EducationTabs tabs={[
          {
            id: "overview",
            label: "Overview",
            icon: BookOpen,
            content: (
              <>
                <section className="panel education-welcome" aria-labelledby="education-welcome-title">
                  <div className="education-welcome-icon" aria-hidden="true">
                    <BookOpen size={36} strokeWidth={1.5} />
                  </div>
                  <div className="education-welcome-copy">
                    <h2 id="education-welcome-title">Your eye health journey</h2>
                    <p>Explore information about diabetic retinopathy and retinal screening in one place.</p>
                  </div>
                </section>
                <EducationIntroduction />
                <EducationSymptoms />
              </>
            ),
          },
          {
            id: "stages",
            label: "DR stages",
            icon: Layers,
            content: <EducationGradeExplorer />,
          },
          {
            id: "eye-care",
            label: "Eye care",
            icon: ShieldCheck,
            content: <EducationRiskFactors />,
          },
        ]} />

        <aside className="education-notice" aria-label="Educational disclaimer">
          <Info size={18} aria-hidden="true" />
          <p>For educational purposes only. This information does not replace a professional eye examination. Consult your ophthalmologist for medical advice.</p>
        </aside>
      </main>
    </AppShell>
  );
}
