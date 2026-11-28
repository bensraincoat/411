export async function saveScreeningReport(
  element: HTMLElement,
  scanId: string,
  canSave: () => boolean
) {
  const [{ default: html2canvas }, { jsPDF }] =
    await Promise.all([
      import("html2canvas"),
      import("jspdf"),
    ]);

  if (!canSave()) {
    throw new Error(
      "The selected screening or session changed. Try again."
    );
  }

  const canvas = await html2canvas(element, {
    backgroundColor: "#ffffff",
    scale: 2,
    windowWidth: 1100,
    logging: false,

    onclone: (clonedDocument) => {
      const report =
        clonedDocument.querySelector<HTMLElement>(
          "[data-screening-report]"
        );

      if (!report) return;

      report.style.width = "760px";
      report.style.maxWidth = "none";
      report.style.margin = "0";
      report.style.boxShadow = "none";
    },
  });

  if (!canSave()) {
    throw new Error(
      "The selected screening or session changed. Try again."
    );
  }

  const doc = new jsPDF({
    unit: "mm",
    format: "a4",
  });

  const width = doc.internal.pageSize.getWidth();
  const height = doc.internal.pageSize.getHeight();

  const ratio = Math.min(
    (width - 16) / canvas.width,
    (height - 16) / canvas.height
  );

  const imageWidth = canvas.width * ratio;
  const imageHeight = canvas.height * ratio;

  doc.setProperties({
    title: "openI RETINA26 research screening report",
    subject: "Experimental model output, not a diagnosis",
    creator: "openI",
  });

  doc.addImage(
    canvas,
    "PNG",
    (width - imageWidth) / 2,
    8,
    imageWidth,
    imageHeight
  );

  doc.save(`openI-RETINA26-${scanId.slice(0, 8)}.pdf`);
}