import { Download, Loader2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { API_BASE_URL, tokenStore } from "../api/client";
import type { Scan } from "../api/types";
import { Button } from "./ui";
import { categoryEducation } from "./ResearchScanExplanation";
import { ReportImageViewer, type ReportImageMode } from "./ReportImageViewer";
import { fetchReportGradCam, useReportGradCam } from "../hooks/useReportGradCam";
import type { ReportClinician } from "../utils/screeningReport";
import "./ScreeningReport.css";

export function DownloadScreeningReport({ scan, scans, clinician, clinicianReady }: {
  scan: Scan;
  scans: Scan[];
  clinician: ReportClinician;
  clinicianReady: boolean;
}) {
  const [mode, setMode] = useState<ReportImageMode>("original");
  const [requestedHeatmap, setRequestedHeatmap] = useState(false);
  const [image, setImage] = useState<{ url: string; bytes: Uint8Array }>();
  const [imageError, setImageError] = useState("");
  const [heatmapDecodeError, setHeatmapDecodeError] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const exportRequest = useRef<AbortController | null>(null);
  const heatmap = useReportGradCam(scan.id, requestedHeatmap);
  const info = categoryEducation[scan.grade];

  useEffect(() => {
    const control = new AbortController();
    let objectUrl: string | undefined;
    const token = tokenStore.get();

    async function loadImage() {
      try {
        if (!token) throw new Error("Sign in to view your screening image.");
        const response = await fetch(`${API_BASE_URL}/api/research-scans/${encodeURIComponent(scan.id)}/image`, {
          headers: { Authorization: `Bearer ${token}` },
          cache: "no-store",
          signal: control.signal,
        });
        if (!response.ok) throw new Error("Screening image unavailable.");
        const blob = await response.blob();
        const bytes = new Uint8Array(await blob.arrayBuffer());
        if (control.signal.aborted || tokenStore.get() !== token) return;
        objectUrl = URL.createObjectURL(blob);
        setImage({ url: objectUrl, bytes });
      } catch (err) {
        if (!control.signal.aborted) setImageError(err instanceof Error ? err.message : "Image unavailable.");
      }
    }

    void loadImage();
    return () => {
      control.abort();
      exportRequest.current?.abort();
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [scan.id]);

  function selectMode(next: ReportImageMode) {
    setMode(next);
    if (next !== "original") setRequestedHeatmap(true);
  }

  async function download() {
    if (!image || busy || exportRequest.current) return;
    const token = tokenStore.get();
    if (!token) { setError("Sign in to download your report."); return; }
    const control = new AbortController();
    exportRequest.current = control;
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const { buildScreeningReport } = await import("../utils/screeningReport");
      let overlay = heatmapDecodeError ? undefined : heatmap.data;
      if (!overlay) {
        try { overlay = await fetchReportGradCam(scan.id, control.signal); }
        catch { /* Export the original if model explanations are unavailable. */ }
      }
      if (control.signal.aborted || tokenStore.get() !== token) return;
      const { doc, hasOverlay } = buildScreeningReport({
        scan, scans, original: image.bytes, heatmap: overlay,
        clinician, clinicianReady, overview: info?.overview,
      });
      doc.save(`openI-Screening-Report-${scan.id.slice(0, 8)}.pdf`);
      setMessage(hasOverlay ? "Screening report downloaded." : "Report downloaded. Grad-CAM was unavailable.");
    } catch (err) {
      if (!control.signal.aborted) setError(err instanceof Error ? err.message : "Unable to create report.");
    } finally {
      exportRequest.current = null;
      if (!control.signal.aborted) setBusy(false);
    }
  }

  return (
    <div className="compact-screening-result">
      <div className={`feature-body compact-screening-body${mode === "compare" ? " compact-screening-compare" : ""}`}>
        <ReportImageViewer
          mode={mode} onMode={selectMode} busy={busy}
          imageUrl={image?.url} imageError={imageError}
          onImageError={() => { setImageError("Image unavailable."); setImage(undefined); }}
          heatmapUrl={heatmap.data?.overlay} heatmapLoading={heatmap.loading}
          heatmapError={heatmap.error || heatmapDecodeError}
          onHeatmapLoad={() => setHeatmapDecodeError("")}
          onHeatmapError={() => setHeatmapDecodeError("Could not display Grad-CAM.")}
          onRetry={() => { setHeatmapDecodeError(""); heatmap.retry(); }}
        />
        <div className="feature-info compact-screening-info">
          <span className="grade">Level {scan.grade}</span>
          <h2>{scan.label}</h2>
          <p className="muted-copy">YOLO26 Nano</p>
          <Button type="button" disabled={!image || busy || heatmap.loading} onClick={download}>
            {busy ? <Loader2 className="animate-spin" aria-hidden="true" /> : <Download aria-hidden="true" />}
            {busy ? "Preparing PDF..." : "Download PDF"}
          </Button>
          {message && <p role="status" className="muted-copy">{message}</p>}
          {error && <p role="alert" className="form-error">{error}</p>}
          <p className="feature-disclaimer">Research screening result, not a diagnosis.</p>
        </div>
      </div>
      <div className="compact-screening-explanations">
        <details className="sr-explanation-details">
          <summary>Understanding this grade</summary>
          <p><strong>{info?.title || scan.label}</strong></p>
          <p>{info?.overview}</p>
          <p><strong>How eye specialists assess this category</strong></p>
          <p>{info?.typicalFindings}</p>
        </details>
        <details className="sr-explanation-details">
          <summary>Technical Grad-CAM details</summary>
          <p>Grad-CAM uses gradient-weighted activation mapping to visualize the spatial features that influenced the classification.</p>
          {heatmap.data && <p>Method: {heatmap.data.method}{heatmap.data.layer ? ` / Layer: ${heatmap.data.layer}` : ""}</p>}
        </details>
      </div>
    </div>
  );
}
