import { jsPDF } from "jspdf";
import type { Scan } from "../api/types";
import type { ReportHeatmap } from "../hooks/useReportGradCam";

export type ReportClinician = { name: string; specialty?: string; clinic?: string } | null;
const INK = "#203a3d";
const MUTED = "#536665";
const TEAL = "#076678";
const BORDER = "#d7e2df";
const LEVELS = [
  { name: "No DR", color: "#427b58" },
  { name: "Mild NPDR", color: "#178078" },
  { name: "Moderate NPDR", color: "#b57614" },
  { name: "Severe NPDR", color: "#bd4e1c" },
  { name: "Proliferative DR", color: "#9d0006" },
];

type ReportData = {
  scan: Scan;
  scans: Scan[];
  original: Uint8Array;
  heatmap?: ReportHeatmap;
  clinician: ReportClinician;
  clinicianReady: boolean;
  overview?: string;
};

export function buildScreeningReport(data: ReportData) {
  const { scan, original, clinician, clinicianReady } = data;
  const doc = new jsPDF({ unit: "mm", format: "a4", compress: true });
  const m = 12;
  const width = 186;

  function text(value: string, x: number, y: number, size = 10, bold = false, color = INK) {
    doc.setFont("helvetica", bold ? "bold" : "normal");
    doc.setFontSize(size);
    doc.setTextColor(color);
    doc.text(value, x, y);
  }

  function center(value: string, x: number, y: number, size = 10, bold = false, color = INK) {
    doc.setFont("helvetica", bold ? "bold" : "normal");
    doc.setFontSize(size);
    doc.setTextColor(color);
    doc.text(value, x, y, { align: "center" });
  }

  function fit(value: string, maxWidth: number, size: number, bold = false) {
    doc.setFont("helvetica", bold ? "bold" : "normal");
    doc.setFontSize(size);
    if (doc.getTextWidth(value) <= maxWidth) return value;
    let shortened = value;
    while (shortened.length && doc.getTextWidth(shortened + "...") > maxWidth) shortened = shortened.slice(0, -1);
    return shortened + "...";
  }

  function wrap(value: string, x: number, y: number, maxWidth: number, maxLines: number, size = 10, color = MUTED) {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(size);
    doc.setTextColor(color);
    const lines: string[] = doc.splitTextToSize(value, maxWidth);
    const visible = lines.slice(0, maxLines);
    if (lines.length > maxLines) visible[maxLines - 1] = fit(visible[maxLines - 1] + "...", maxWidth, size);
    doc.text(visible, x, y);
  }

  function panel(x: number, y: number, w: number, h: number, bg = "#f4f7f6") {
    doc.setFillColor(bg);
    doc.setDrawColor(BORDER);
    doc.setLineWidth(0.3);
    doc.roundedRect(x, y, w, h, 2.5, 2.5, "FD");
  }

  function photo(source: Uint8Array | string, x: number, y: number, w: number, h: number) {
    const props = doc.getImageProperties(source);
    const scale = Math.min(w / props.width, h / props.height);
    const iw = props.width * scale;
    const ih = props.height * scale;
    doc.addImage(source, props.fileType, x + (w - iw) / 2, y + (h - ih) / 2, iw, ih, undefined, "FAST");
  }

  // Original openI mark, drawn as vector paths.
  function eyeMark() {
    const x = 174, y = 9, s = 0.34;
    const point = (a: number, b: number) => [x + a * s, y + b * s];
    doc.setDrawColor("#fbf1c7");
    doc.setFillColor("#fbf1c7");
    doc.setLineWidth(0.75);
    doc.path([
      { op: "m", c: point(3, 22) },
      { op: "c", c: [...point(10, 9), ...point(20, 3), ...point(32, 3)] },
      { op: "c", c: [...point(44, 3), ...point(54, 9), ...point(61, 22)] },
      { op: "c", c: [...point(54, 35), ...point(44, 41), ...point(32, 41)] },
      { op: "c", c: [...point(20, 41), ...point(10, 35), ...point(3, 22)] },
      { op: "h", c: [] },
    ]);
    doc.stroke();
    doc.circle(x + 32 * s, y + 22 * s, 10 * s, "S");
    doc.circle(x + 32 * s, y + 22 * s, 3.5 * s, "F");
    for (const [a,b,c,d] of [[14,7,9,2],[50,7,55,2],[14,37,9,42],[50,37,55,42]]) {
      doc.line(x + a*s, y + b*s, x + c*s, y + d*s);
    }
  }

  doc.setProperties({ title: "openI Research screening report", subject: "Research screening result", creator: "openI" });
  doc.setFillColor(TEAL);
  doc.rect(0, 0, 210, 31, "F");
  text("openI", m, 15, 28, true, "#ffffff");
  text("Research screening report", m, 24, 11, false, "#ffffff");
  eyeMark();

  const date = new Date(scan.created_at);
  const dateLabel = Number.isNaN(date.getTime()) ? "Unavailable" : date.toLocaleString("en-US");
  text("SCREENED ON", m, 39, 8, true, MUTED);
  text(dateLabel, m, 45, 11, true);
  text("MODEL", 144, 39, 8, true, MUTED);
  const model = scan.model_name?.replace(/\s*\(APTOS research\)/i, "").trim() || "YOLO26 Nano";
  text(fit(model, 54, 10, true), 144, 45, 10, true);

  // Fixed three-column layout. Photographs maintain their original aspect ratios.
  panel(m, 50, 61, 63);
  panel(77, 50, 61, 63);
  panel(142, 50, 56, 63);
  photo(original, 16, 55, 53, 47);
  center("Original photograph", 42.5, 108, 8.5, true);
  let hasOverlay = false;
  if (data.heatmap) {
    try {
      photo(data.heatmap.overlay, 81, 55, 53, 47);
      hasOverlay = true;
    } catch { /* A failed overlay must not prevent the original report. */ }
  }
  if (!hasOverlay) center("Heatmap unavailable", 107.5, 80, 9, false, MUTED);
  center("Grad-CAM overlay", 107.5, 108, 8.5, true);

  // Vector model-score ring (no bitmap, no browser screenshot).
  const valid = Number.isFinite(scan.confidence) && scan.confidence >= 0 && scan.confidence <= 1;
  const score = valid ? scan.confidence * 100 : 0;
  const cx = 170, cy = 73, r = 15;
  doc.setLineWidth(3.3);
  doc.setDrawColor("#d7e2df");
  doc.circle(cx, cy, r, "S");
  if (valid && score > 0) {
    const count = Math.max(1, Math.ceil(96 * score / 100));
    const path: { op: string; c: number[] }[] = [{ op: "m", c: [cx, cy-r] }];
    for (let i = 1; i <= count; i++) {
      const angle = -Math.PI/2 + (2*Math.PI*score/100)*(i/count);
      path.push({ op: "l", c: [cx+r*Math.cos(angle), cy+r*Math.sin(angle)] });
    }
    doc.setDrawColor(TEAL);
    doc.setLineCap("round");
    doc.path(path);
    doc.stroke();
    doc.setLineCap("butt");
  }
  center(valid ? `${score.toFixed(1)}%` : "N/A", cx, 74, 16, true);
  center("MODEL SCORE", cx, 80, 7.5, false, MUTED);
  center(`Level ${scan.grade}`, cx, 98, 12, true, LEVELS[scan.grade]?.color ?? INK);
  center(scan.label, cx, 104, 9, true);
  if (hasOverlay) text("Grad-CAM: warmer colors indicate stronger influence on the selected model score.", m, 119, 8.5, false, MUTED);

  text("Predicted severity level", m, 129, 12, true);
  const tileWidth = (width - 12) / 5;
  LEVELS.forEach((level, index) => {
    const x = m + index * (tileWidth + 3);
    panel(x, 134, tileWidth, 22, index === scan.grade ? "#e6f3f0" : "#f4f7f6");
    doc.setFillColor(level.color);
    doc.rect(x + 1, 135, tileWidth - 2, 1.4, "F");
    center(String(index), x + tileWidth/2, 143, 12, true);
    center(level.name, x + tileWidth/2, 149, 8);
    if (index === scan.grade) center("PREDICTED", x + tileWidth/2, 153.5, 6.5, true, TEAL);
  });

  text("Recent screening results", m, 165, 12, true);
  text("Individual model predictions, not a measure of clinical progression.", m, 170, 8, false, MUTED);
  const history = [...data.scans].sort((a,b) => b.created_at.localeCompare(a.created_at)).slice(0, 6);
  if (!history.some(item => item.id === scan.id)) history.splice(5, 1, scan);
  history.reverse();
  const count = Math.max(history.length, 1);
  const col = (width - (count - 1)*3) / count;
  history.forEach((item, index) => {
    const x = m + index * (col + 3);
    panel(x, 174, col, 29, item.id === scan.id ? "#e6f3f0" : "#f4f7f6");
    const barHeight = item.grade * 3;
    doc.setFillColor(LEVELS[item.grade]?.color ?? INK);
    if (barHeight) doc.roundedRect(x+col/2-4, 192-barHeight, 8, barHeight, 0.8, 0.8, "F");
    else doc.rect(x+col/2-4, 191.6, 8, 0.4, "F");
    center(`Level ${item.grade}`, x+col/2, 178.5, 8, true);
    const day = new Date(item.created_at);
    center(day.toLocaleDateString("en-US", {month:"short",day:"numeric"}), x+col/2, 196.5, 8);
    center(day.toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"}), x+col/2, 200.5, 7, false, MUTED);
  });

  panel(m, 208, width, 23, "#f7faf9");
  text("Current selected ophthalmologist", 16, 214, 10, true);
  const clinicianName = !clinicianReady ? "Clinician details unavailable" : clinician?.name || "No clinician selected";
  text(fit(clinicianName, 178, 11, true), 16, 220, 11, true);
  const clinicianDetail = clinicianReady && clinician ? [clinician.specialty, clinician.clinic].filter(Boolean).join(" / ") : "";
  if (clinicianDetail) text(fit(clinicianDetail, 178, 8), 16, 225, 8, false, MUTED);
  text("Current selection only - clinician review is not implied.", 16, clinicianDetail ? 229 : 225, 8, false, MUTED);

  text("Understanding this grade", m, 240, 11, true);
  wrap(data.overview || "The classification summarizes the selected model output.", m, 245, width, 3, 9, MUTED);

  panel(m, 259, width, 16, "#fff5dc");
  text("Research screening report", 16, 265, 10, true, "#62471a");
  wrap("This screening report is intended for research purposes and does not constitute a medical diagnosis. Please consult your opthalmologist for further evaluation.", 16, 270, 178, 2, 8, "#62471a");
  text("Private research record / Store and share with care.", m, 282, 8, false, MUTED);
  text(`Screening ID: ${scan.id}`, m, 287, 8, false, MUTED);

  return { doc, hasOverlay };
}
