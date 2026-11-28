import { ScanEye, Stethoscope } from "lucide-react";
import { EyeMark } from "./AppShell";
import type { Scan } from "../api/types";

const LEVELS = [
  { name: "No DR", color: "#427b58" },
  { name: "Mild NPDR", color: "#178078" },
  { name: "Moderate NPDR", color: "#b57614" },
  { name: "Severe NPDR", color: "#bd4e1c" },
  { name: "Proliferative DR", color: "#9d0006" },
];

export type ReportClinician = {
  name: string;
  specialty?: string;
  clinic?: string;
} | null;

export function ScreeningReportContent({
  scan,
  scans,
  imageUrl,
  imageError,
  clinician,
  clinicianReady,
  busy,
  onSelect,
  onImageLoad,
  onImageError,
}: {
  scan: Scan;
  scans: Scan[];
  imageUrl?: string;
  imageError?: string;
  clinician: ReportClinician;
  clinicianReady: boolean;
  busy: boolean;
  onSelect: (id: string) => void;
  onImageLoad: () => void;
  onImageError: () => void;
}) {
  const validScore =
    Number.isFinite(scan.confidence) &&
    scan.confidence >= 0 &&
    scan.confidence <= 1;

  const score = validScore
    ? scan.confidence * 100
    : 0;

  const circumference = 2 * Math.PI * 48;

  const recent = scans.slice(0, 6);

  if (!recent.some((item) => item.id === scan.id)) {
    recent.splice(5, 1, scan);
  }

  const history = recent.slice().reverse();

  return (
    <>
      <header className="sr-header">
        <div>
          <strong>openI</strong>
          <span>RETINA26 / Research screening report</span>
        </div>
        <EyeMark compact />
      </header>

      <div className="sr-body">

        <div className="sr-meta">
          <div>
            <span>Screened on</span>
            <strong>
              {new Date(scan.created_at).toLocaleString()}
            </strong>
          </div>

          <div>
            <span>Model</span>
            <strong>
  {scan.model_name?.replace(/\s*\(APTOS research\)/i, "").trim() || "YOLO26 Nano"}
</strong>
          </div>
        </div>

        <div className="sr-result-grid">

          <div className="sr-image-panel">
            {imageUrl ? (
              <img
                key={scan.id}
                src={imageUrl}
                alt="Retinal test photograph"
                onLoad={onImageLoad}
                onError={onImageError}
              />
            ) : (
              <p role="status">
                {imageError || "Loading retinal photograph..."}
              </p>
            )}
            <small>Retinal test photograph</small>
          </div>

          <div className="sr-score-panel">
            <svg
              viewBox="0 0 124 124"
              className="sr-score-ring"
              role="img"
              aria-label={
                validScore
                  ? `Model score ${score.toFixed(1)} percent`
                  : "Model score unavailable"
              }
            >
              <circle
                cx="62"
                cy="62"
                r="48"
                fill="none"
                stroke="#e7eceb"
                strokeWidth="10"
              />

              <circle
                cx="62"
                cy="62"
                r="48"
                fill="none"
                stroke="#076678"
                strokeWidth="10"
                strokeDasharray={
                  `${circumference * score / 100} ${circumference}`
                }
                strokeLinecap="round"
                transform="rotate(-90 62 62)"
              />

              <text
                x="62"
                y="58"
                textAnchor="middle"
                fill="#203a3d"
                fontSize="23"
                fontWeight="700"
              >
                {validScore ? `${score.toFixed(1)}%` : "N/A"}
              </text>

              <text
                x="62"
                y="76"
                textAnchor="middle"
                fill="#536665"
                fontSize="10"
              >
                MODEL SCORE
              </text>
            </svg>

            <strong
              style={{
                color: LEVELS[scan.grade]?.color || "#203a3d"
              }}
            >
              Level {scan.grade} / {scan.label}
            </strong>

            <small>Model score, not a clinical probability</small>
          </div>
        </div>

        <section aria-label="Predicted severity level">
          <h3>Predicted severity level</h3>

          <div className="sr-levels">
            {LEVELS.map((level, index) => (
              <div
                key={level.name}
                className={`sr-level${
                  scan.grade === index
                    ? " sr-level-selected"
                    : ""
                }`}
                style={{ borderTopColor: level.color }}
              >
                <strong>{index}</strong>
                <span>{level.name}</span>

                {scan.grade === index && (
                  <small>Predicted</small>
                )}
              </div>
            ))}
          </div>
        </section>

        <section aria-label="Recent screening history">
          <h3>Recent screening results</h3>

          <p className="sr-note">
            Select a bar to view that screening.
            Separate test images do not establish
            clinical disease progression.
          </p>

          <div className="sr-history">
            {history.map((item) => {
              const date = new Date(item.created_at);

              return (
                <button
                  key={item.id}
                  type="button"
                  className={`sr-history-item${
                    item.id === scan.id
                      ? " sr-history-selected"
                      : ""
                  }`}
                  aria-pressed={item.id === scan.id}
                  disabled={busy}
                  aria-label={`View screening from ${
                    date.toLocaleString()
                  }, level ${item.grade}, ${item.label}`}
                  title={`${date.toLocaleString()} | Level ${
                    item.grade
                  }: ${item.label}`}
                  onClick={() => onSelect(item.id)}
                >
                  <strong>Level {item.grade}</strong>

                  <span className="sr-bar-track">
                    <span
                      className="sr-bar"
                      style={{
                        height: `${Math.max(item.grade * 25, 4)}%`,
                        background: LEVELS[item.grade]?.color
                      }}
                    />
                  </span>

                  <small>
                    {date.toLocaleDateString(undefined, {
                      month: "short",
                      day: "numeric"
                    })}
                  </small>
                </button>
              );
            })}
          </div>
        </section>

        <section className="sr-clinician">
          <Stethoscope aria-hidden="true" size={26} />

          <div>
            <h3>Current selected ophthalmologist</h3>

            {!clinicianReady ? (
              <strong>Clinician details unavailable or loading</strong>
            ) : clinician ? (
              <>
                <strong>{clinician.name}</strong>
                <p>
                  {[clinician.specialty, clinician.clinic]
                    .filter(Boolean)
                    .join(" / ")}
                </p>
              </>
            ) : (
              <strong>No clinician selected</strong>
            )}

            <small>
              Current selection only; does not indicate
              clinician review or approval.
            </small>
          </div>
        </section>

        <div className="sr-disclaimer">
          <strong>
            Research use only - not a medical diagnosis.
          </strong>

          <p>
            This experimental classifier is not clinically
            validated. Do not use its result for diagnosis
            or treatment. Consult a qualified eye-care
            professional for clinical interpretation.
          </p>
        </div>

        <footer className="sr-footer">
          <span>
            Private research record / Store and share with care.
          </span>
          <span>Screening ID: {scan.id}</span>
        </footer>
      </div>
    </>
  );
}