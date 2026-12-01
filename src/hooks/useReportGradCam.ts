import { useEffect, useState } from "react";
import { API_BASE_URL, tokenStore } from "../api/client";

export type ReportHeatmap = {
  overlay: string;
  method: string;
  layer: string;
};

type HeatmapState = {
  scanId: string;
  loading: boolean;
  data?: ReportHeatmap;
  error?: string;
};

export async function fetchReportGradCam(scanId: string, signal: AbortSignal): Promise<ReportHeatmap> {
  const token = tokenStore.get();
  if (!token) throw new Error("Sign in to view Grad-CAM.");
  const response = await fetch(
    `${API_BASE_URL}/api/research-scans/${encodeURIComponent(scanId)}/explanation`,
    { headers: { Authorization: `Bearer ${token}` }, cache: "no-store", signal }
  );
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || "Grad-CAM unavailable.");
  if (typeof result.overlay !== "string" || !result.overlay.startsWith("data:image/jpeg;base64,")) {
    throw new Error("Grad-CAM image unavailable.");
  }
  if (signal.aborted || tokenStore.get() !== token) throw new Error("Screening or session changed.");
  return { overlay: result.overlay, method: String(result.method || "Experimental Grad-CAM"), layer: String(result.layer || "") };
}

/** Loads the existing authenticated Grad-CAM endpoint only when requested. */
export function useReportGradCam(scanId: string, enabled: boolean) {
  const [state, setState] = useState<HeatmapState>();
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!enabled) return;

    const controller = new AbortController();
    setState({ scanId, loading: true });

    async function load() {
      try {
        const data = await fetchReportGradCam(scanId, controller.signal);
        if (!controller.signal.aborted) setState({ scanId, loading: false, data });
      } catch (err) {
        if (!controller.signal.aborted) {
          setState({
            scanId,
            loading: false,
            error: err instanceof Error ? err.message : "Grad-CAM unavailable.",
          });
        }
      }
    }

    void load();
    return () => controller.abort();
  }, [scanId, enabled, attempt]);

  const current = enabled && state?.scanId === scanId ? state : undefined;

  return {
    data: current?.data,
    loading: enabled && (current?.loading ?? true),
    error: current?.error,
    retry: () => setAttempt((value) => value + 1),
  };
}
