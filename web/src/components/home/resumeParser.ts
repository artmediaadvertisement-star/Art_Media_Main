export interface ParsedResume {
  fullName?: string;
  email?: string;
  phone?: string;
  qualification?: string;
  profile?: string;
  filledCount: number;
}

function unescapePdfString(raw: string): string {
  return raw
    .replace(/\\n/g, "\n")
    .replace(/\\r/g, " ")
    .replace(/\\t/g, " ")
    .replace(/\\\(/g, "(")
    .replace(/\\\)/g, ")")
    .replace(/\\\\/g, "\\")
    .replace(/\\([0-7]{1,3})/g, (_, oct: string) =>
      String.fromCharCode(parseInt(oct, 8))
    );
}

function extractTextFromStream(content: string): string {
  const parts: string[] = [];
  // Match (...) Tj
  const tjRegex = /\(([^\\()]*(?:\\.[^\\()]*)*)\)\s*Tj/g;
  let m: RegExpExecArray | null;
  while ((m = tjRegex.exec(content)) !== null) {
    parts.push(unescapePdfString(m[1]));
  }
  // Match [...] TJ
  const tjArrRegex = /\[([\s\S]*?)\]\s*TJ/g;
  while ((m = tjArrRegex.exec(content)) !== null) {
    const inner = m[1];
    const strRegex = /\(([^\\()]*(?:\\.[^\\()]*)*)\)/g;
    let s: RegExpExecArray | null;
    const chunk: string[] = [];
    while ((s = strRegex.exec(inner)) !== null) {
      chunk.push(unescapePdfString(s[1]));
    }
    if (chunk.length) parts.push(chunk.join(""));
  }
  return parts.join(" ");
}

async function inflateBytes(bytes: Uint8Array): Promise<string | null> {
  if (typeof DecompressionStream === "undefined") return null;
  try {
    const stream = new Blob([bytes as BlobPart])
      .stream()
      .pipeThrough(new DecompressionStream("deflate"));
    const buf = await new Response(stream).arrayBuffer();
    return new TextDecoder("latin1").decode(buf);
  } catch {
    return null;
  }
}

async function extractPdfText(file: File): Promise<string> {
  const buffer = await file.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  const latin1 = new TextDecoder("latin1").decode(bytes);
  const collected: string[] = [];

  // Scan FlateDecode streams and uncompressed streams
  let searchIdx = 0;
  let streamCount = 0;
  while (searchIdx < latin1.length && streamCount < 40) {
    const startMarker = latin1.indexOf("stream", searchIdx);
    if (startMarker === -1) break;
    const afterStart = startMarker + 6;
    const dataStart =
      latin1[afterStart] === "\r" && latin1[afterStart + 1] === "\n"
        ? afterStart + 2
        : latin1[afterStart] === "\n" || latin1[afterStart] === "\r"
          ? afterStart + 1
          : -1;
    if (dataStart === -1) {
      searchIdx = afterStart;
      continue;
    }
    const endMarker = latin1.indexOf("endstream", dataStart);
    if (endMarker === -1) break;
    streamCount += 1;

    // Trim trailing CRLF/LF before endstream
    let dataEnd = endMarker;
    if (dataEnd > dataStart && latin1[dataEnd - 1] === "\n") dataEnd -= 1;
    if (dataEnd > dataStart && latin1[dataEnd - 1] === "\r") dataEnd -= 1;

    const headerSlice = latin1.slice(Math.max(0, startMarker - 200), startMarker);
    if (headerSlice.includes("FlateDecode")) {
      const inflated = await inflateBytes(bytes.subarray(dataStart, dataEnd));
      if (inflated && (inflated.includes("Tj") || inflated.includes("TJ"))) {
        collected.push(extractTextFromStream(inflated));
      }
    } else {
      const raw = latin1.slice(dataStart, dataEnd);
      if (raw.includes("Tj") || raw.includes("TJ")) {
        collected.push(extractTextFromStream(raw));
      }
    }

    searchIdx = endMarker + 9;
  }

  return collected
    .join("\n")
    .replace(/[^\x20-\x7E\n]/g, " ")
    .replace(/[ \t]{2,}/g, " ")
    .trim();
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

  const name = guessName(text, file.name);
  if (name) {
    result.fullName = name;
    result.filledCount += 1;
  }

  return result;
}
