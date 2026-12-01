export type ReportImageMode = "original" | "heatmap" | "compare";

const VIEWS: { value: ReportImageMode; label: string }[] = [
  { value: "original", label: "Original" },
  { value: "heatmap", label: "Grad-CAM" },
  { value: "compare", label: "Compare" },
];

export function ReportImageViewer({
  mode, onMode, busy, imageUrl, imageError, onImageError,
  heatmapUrl, heatmapLoading, heatmapError, onHeatmapLoad, onHeatmapError, onRetry,
}: {
  mode: ReportImageMode;
  onMode: (mode: ReportImageMode) => void;
  busy: boolean;
  imageUrl?: string;
  imageError?: string;
  onImageError: () => void;
  heatmapUrl?: string;
  heatmapLoading: boolean;
  heatmapError?: string;
  onHeatmapLoad: () => void;
  onHeatmapError: () => void;
  onRetry: () => void;
}) {
  return (
    <div className="sr-image-panel">
      <div className="sr-view-controls" role="group" aria-label="Retinal image view">
        {VIEWS.map((view) => (
          <button key={view.value} type="button"
            className={mode === view.value ? "sr-view-active" : ""}
            aria-pressed={mode === view.value} disabled={busy}
            onClick={() => onMode(view.value)}>
            {view.label}
          </button>
        ))}
      </div>

      <div className={`sr-photo-grid${mode === "compare" ? " sr-photo-compare" : ""}`}>
        {mode !== "heatmap" && (
          <figure>
            {imageUrl ? (
              <img src={imageUrl} alt="Original retinal test photograph" onError={onImageError} />
            ) : <p role="status">{imageError || "Loading photograph..."}</p>}
            <figcaption>Original photograph</figcaption>
          </figure>
        )}
        {mode !== "original" && (
          <figure>
            {heatmapUrl && !heatmapError ? (
              <img src={heatmapUrl} alt="Experimental Grad-CAM overlay" onLoad={onHeatmapLoad} onError={onHeatmapError} />
            ) : (
              <div className="sr-heatmap-placeholder" role="status">
                <span>{heatmapLoading ? "Generating Grad-CAM..." : heatmapError || "Heatmap unavailable"}</span>
                {!heatmapLoading && (
                  <button type="button" onClick={onRetry} disabled={busy}>Retry</button>
                )}
              </div>
            )}
            <figcaption>Grad-CAM overlay (model input)</figcaption>
          </figure>
        )}
      </div>

      {mode !== "original" && (
        <div className="sr-heatmap-note">
          Grad-CAM highlights image regions that influenced the prediction. Warmer colors represent stronger model influence.
        </div>
      )}
    </div>
  );
}
