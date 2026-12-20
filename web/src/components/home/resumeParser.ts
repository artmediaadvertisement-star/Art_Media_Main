export interface ParsedResume {
  fullName?: string;
  email?: string;
  phone?: string;
  qualification?: string;
  profile?: string;
  filledCount: number;
}

// Extract real PDF text locally. No resume or personal data is sent to a third-party parser.
async function extractPdfText(file: File): Promise<string> {
  const pdfjs = await import("pdfjs-dist");
  const worker = new Worker(new URL("./resume.worker.ts", import.meta.url), { type: "module" });
  const pdfWorker = pdfjs.PDFWorker.create({ port: worker });
  const task = pdfjs.getDocument({
    data: new Uint8Array(await file.arrayBuffer()),
    worker: pdfWorker,
    isEvalSupported: false,
    disableFontFace: true,
    stopAtErrors: false,
  });
  let timeout: ReturnType<typeof setTimeout> | undefined;
  const deadline = new Promise<never>((_, reject) => { timeout = setTimeout(() => reject(new Error("Resume reading timed out.")), 15000); });
  const extract = async () => {
    const pdf = await task.promise;
    const pages: string[] = [];
    for (let i = 1; i <= Math.min(pdf.numPages, 8); i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      let line = "", previousY: number | undefined;
      const lines: string[] = [];
      for (const item of content.items) {
        if (!("str" in item)) continue;
        const y = item.transform[5];
        if (previousY !== undefined && Math.abs(previousY - y) > 3 && line.trim()) {
          lines.push(line.trim()); line = "";
        }
        line += (line ? " " : "") + item.str;
        previousY = y;
        if (item.hasEOL) { lines.push(line.trim()); line = ""; }
      }
      if (line.trim()) lines.push(line.trim());
      pages.push(lines.join("\n"));
      page.cleanup();
    }
    return pages.join("\n").slice(0, 100000);
  };
  try {
    return await Promise.race([extract(), deadline]);
  } finally {
    clearTimeout(timeout);
    // Do not wait indefinitely for a broken worker when timing out.
    void task.destroy().catch(() => {});
    pdfWorker.destroy();
    worker.terminate();
  }
}

const DEGREE_REGEX =
  /\b((?:B\.?\s?Tech|M\.?\s?Tech|B\.?\s?E\.?|M\.?\s?E\.?|B\.?\s?C\.?\s?A\.?|M\.?\s?C\.?\s?A\.?|B\.?\s?B\.?\s?A\.?|M\.?\s?B\.?\s?A\.?|B\.?\s?Com\.?|M\.?\s?Com\.?|B\.?\s?Sc\.?|M\.?\s?Sc\.?|B\.?\s?M\.?\s?M\.?|B\.?\s?M\.?\s?S\.?|B\.?\s?Des\.?|M\.?\s?Des\.?|P\.?\s?G\.?\s?D\.?\s?M\.?|B\.?\s?A\.?|M\.?\s?A\.?|Ph\.?\s?D\.?|Bachelor(?:'s)?|Master(?:'s)?|Diploma)(?:\s+(?:in|of)\s+[A-Za-z& ]{3,32})?)\b/i;

const IGNORE_NAME_WORDS =
  /\b(resume|curriculum|vitae|cv|profile|summary|contact|email|phone|mobile|address|linkedin|github|portfolio|education|experience|skills|objective|mumbai|india|maharashtra)\b/i;

function guessName(text: string, fileName: string): string | undefined {
  const lines = text
    .split(/\n+/)
    .map((l) => l.trim())
    .filter((l) => l.length >= 4 && l.length <= 42);

  for (const line of lines.slice(0, 12)) {
    if (IGNORE_NAME_WORDS.test(line)) continue;
    if (/@|\d/.test(line)) continue;
    const words = line.split(/\s+/).filter(Boolean);
    if (words.length >= 2 && words.length <= 4) {
      if (words.every((w) => /^[A-Za-z.'-]+$/.test(w))) {
        return words
          .map((w) =>
            w.length > 1
              ? w[0].toUpperCase() + w.slice(1).toLowerCase()
              : w.toUpperCase()
          )
          .join(" ");
      }
    }
  }

  // Soft fallback from filename like "Rahul_Sharma_Resume.pdf"
  const cleaned = fileName
    .replace(/\.pdf$/i, "")
    .replace(/[_-]+/g, " ")
    .replace(/\b(resume|cv|curriculum|vitae|updated|final|latest|\d{4})\b/gi, "")
    .replace(/\s{2,}/g, " ")
    .trim();
  const fWords = cleaned.split(" ").filter(Boolean);
  if (
    fWords.length >= 2 &&
    fWords.length <= 3 &&
    fWords.every((w) => /^[A-Za-z]+$/.test(w))
  ) {
    return fWords
      .map((w) => w[0].toUpperCase() + w.slice(1).toLowerCase())
      .join(" ");
  }
  return undefined;
}

export async function parseResumePdf(file: File): Promise<ParsedResume> {
  const text = await extractPdfText(file).catch(() => "");
  const result: ParsedResume = { filledCount: 0 };

  if (text) {
    const emailMatch = text.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
    if (emailMatch) {
      result.email = emailMatch[0].toLowerCase();
      result.filledCount += 1;
    }

    const phoneMatch = text.match(
      /(?:\+91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}|\+\d{1,3}[\s-]?\d{2,4}[\s-]?\d{3,4}[\s-]?\d{3,4}/
    );
    if (phoneMatch) {
      result.phone = phoneMatch[0].replace(/\s{2,}/g, " ").trim();
      result.filledCount += 1;
    }

    const degreeMatch = text.match(DEGREE_REGEX);
    if (degreeMatch) {
      result.qualification = degreeMatch[1].replace(/\s{2,}/g, " ").trim();
      result.filledCount += 1;
    }
  }

  const name = text ? guessName(text, file.name) : undefined;
  if (name) {
    result.fullName = name;
    result.filledCount += 1;
  }

  return result;
}
