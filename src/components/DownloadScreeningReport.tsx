import {
  Download,
  FileChartColumn,
  Loader2,
  X
} from "lucide-react";

import { useEffect, useRef, useState } from "react";
import { API_BASE_URL, tokenStore } from "../api/client";
import type { Scan } from "../api/types";
import { Button } from "./ui";

import {
  ScreeningReportContent,
  type ReportClinician
} from "./ScreeningReportContent";

import "./ScreeningReport.css";

export function DownloadScreeningReport({
  scan,
  scans,
  clinician,
  clinicianReady,
  onSelect,
}: {
  scan: Scan;
  scans: Scan[];
  clinician: ReportClinician;
  clinicianReady: boolean;
  onSelect: (id: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const [image, setImage] = useState<{
    id: string;
    url: string;
  }>();

  const [readyImage, setReadyImage] = useState("");

  const [imageFailure, setImageFailure] = useState<{
    id: string;
    message: string;
  }>();

  const reportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const controller = new AbortController();
    let objectUrl: string | undefined;

    setImage(undefined);
    setReadyImage("");
    setImageFailure(undefined);
    setError("");

    async function loadImage() {
      try {
        const token = tokenStore.get();

        if (!token) {
          throw new Error(
            "Sign in to view your screening image."
          );
        }

        const response = await fetch(
          `${API_BASE_URL}/api/research-scans/${
            encodeURIComponent(scan.id)
          }/image`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            },
            cache: "no-store",
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error("Screening image unavailable.");
        }

        const blob = await response.blob();

        if (controller.signal.aborted) return;

        objectUrl = URL.createObjectURL(blob);

        setImage({
          id: scan.id,
          url: objectUrl
        });

      } catch (err) {
        if (!controller.signal.aborted) {
          setImageFailure({
            id: scan.id,
            message:
              err instanceof Error
                ? err.message
                : "Image unavailable.",
          });
        }
      }
    }

    void loadImage();

    return () => {
      controller.abort();

      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };

  }, [open, scan.id]);

  async function download() {
    if (
      !reportRef.current ||
      busy ||
      readyImage !== scan.id
    ) return;

    const report = reportRef.current;
    const token = tokenStore.get();

    setError("");
    setBusy(true);

    try {
      const { saveScreeningReport } =
        await import("../utils/screeningReport");

      await saveScreeningReport(
        report,
        scan.id,
        () =>
          Boolean(token) &&
          tokenStore.get() === token &&
          report.isConnected &&
          report.dataset.scanId === scan.id
      );

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not create the report. Please try again."
      );

    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="sr-container">

      <div className="sr-controls">

        <Button
          type="button"
          variant="outline"
          disabled={busy}
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
        >
          {open
            ? <X aria-hidden="true" />
            : <FileChartColumn aria-hidden="true" />
          }

          {open
            ? "Close report"
            : "View screening report"
          }
        </Button>

        {open && (
          <Button
            type="button"
            disabled={busy || readyImage !== scan.id}
            onClick={download}
          >
            {busy
              ? <Loader2
                  className="animate-spin"
                  aria-hidden="true"
                />
              : <Download aria-hidden="true" />
            }

            {busy
              ? "Preparing PDF..."
              : "Download PDF"
            }
          </Button>
        )}

      </div>

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}

      {open && (
        <div
          className="sr-paper"
          data-screening-report
          data-scan-id={scan.id}
          ref={reportRef}
        >
          <ScreeningReportContent
            scan={scan}
            scans={scans}
            clinician={clinician}
            clinicianReady={clinicianReady}
            busy={busy}
            imageUrl={
              image?.id === scan.id
                ? image.url
                : undefined
            }
            imageError={
              imageFailure?.id === scan.id
                ? imageFailure.message
                : undefined
            }
            onSelect={onSelect}
            onImageLoad={() => setReadyImage(scan.id)}
            onImageError={() => {
              setReadyImage("");

              setImageFailure({
                id: scan.id,
                message: "Image unavailable."
              });

              setImage(undefined);
            }}
          />
        </div>
      )}

    </section>
  );
}